import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPeople, getAllPeople } from '../../services/swapiService';
import './PeopleList.css';

const PAGE_SIZE = 10;

export const PeopleList: React.FC = () => {
  const [allPeople, setAllPeople] = useState<any[] | null>(null); // array completo, ordenado
  const [people, setPeople] = useState<any[]>([]); // items de la página actual
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [sortBy, setSortBy] = useState<'nombre' | 'peso' | 'altura'>('nombre');

  const parseNum = (v: any) => {
    const s = String(v ?? '').replace(/,/g, '').trim();
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : Infinity;
  };

  const sortArray = (arr: any[], mode: typeof sortBy) => {
    const clone = arr.slice();
    if (mode === 'peso') {
      clone.sort((a: any, b: any) => parseNum(a.mass) - parseNum(b.mass));
    } else if (mode === 'altura') {
      clone.sort((a: any, b: any) => parseNum(a.height) - parseNum(b.height));
    } else {
      clone.sort((a: any, b: any) => String(a.name).localeCompare(String(b.name)));
    }
    return clone;
  };

  // cargar todos los personajes una vez y ordenarlos
  useEffect(() => {
    let mounted = true;
    const loadAll = async () => {
      setLoading(true);
      try {
        const data = await getAllPeople();
        if (!mounted) return;
        const results = Array.isArray(data.results) ? data.results : [];
        const sorted = sortArray(results, sortBy);
        setAllPeople(sorted);
        const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
        setTotalPages(pages);
        setPage(1);
        setPeople(sorted.slice(0, PAGE_SIZE));
      } catch (err) {
        console.error('Error cargando todos los personajes', err);
        setAllPeople([]);
        setPeople([]);
        setTotalPages(1);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadAll();
    return () => { mounted = false; };
  }, [sortBy]);

  // cuando cambia la página usar el array allPeople para slice (no recargar)
  useEffect(() => {
    if (allPeople) {
      const start = (page - 1) * PAGE_SIZE;
      setPeople(allPeople.slice(start, start + PAGE_SIZE));
    } else {
      // fallback: si allPeople no está aún, pedir solo la página
      let mounted = true;
      const loadPage = async () => {
        setLoading(true);
        try {
          const data = await getPeople(page);
          if (!mounted) return;
          const results = Array.isArray(data.results) ? data.results : [];
          const sorted = sortArray(results, sortBy); // ordena solo la página como fallback
          setPeople(sorted);
          setTotalPages(Math.max(1, Math.ceil((data.count || results.length) / PAGE_SIZE)));
        } catch (err) {
          console.error('Error cargando página', err);
          setPeople([]);
          setTotalPages(1);
        } finally {
          if (mounted) setLoading(false);
        }
      };
      loadPage();
      return () => { mounted = false; };
    }
  }, [page, allPeople, sortBy]);

  const getIdFromUrl = (url: string) => {
    const m = url.match(/\/people\/(\d+)\/?$/);
    return m ? m[1] : '';
  };

  return (
    <div className="people-list">
      <h2>Personajes de Star Wars</h2>

      <div className="sort-controls">
        <label>Ordenar por: </label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
          <option value="nombre">Nombre</option>
          <option value="peso">Peso</option>
          <option value="altura">Altura</option>
        </select>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : people.length === 0 ? (
        <p>No se encontraron personajes.</p>
      ) : (
        <>
          <div className="people-grid">
            {people.map((person: any) => {
              const id = getIdFromUrl(person.url || '');
              return (
                <Link to={`/people/${id}`} key={person.url || person.name}>
                  <div className="person-card">
                    <h3>{person.name}</h3>
                    <p><strong>Altura:</strong> {person.height}</p>
                    <p><strong>Peso:</strong> {person.mass}</p>
                    <p><strong>Género:</strong> {person.gender}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
              Anterior
            </button>
            <span>Página {page} de {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
};