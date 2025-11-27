import React, { useState, useEffect } from 'react';
import { getPlanets, getPerson } from '../../services/swapiService';
import './PlanetsList.css';

export const PlanetsList: React.FC = () => {
  const [planetsMap, setPlanetsMap] = useState<Record<string, string[]>>({});
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPlanets(page);
        if (!mounted) return;
        const map: Record<string, string[]> = {};
        await Promise.all(
          (data.results || []).map(async (planet: any) => {
            if (!planet || !planet.name) return;
            const residentUrls: string[] = planet.residents || [];
            if (residentUrls.length === 0) {
              map[planet.name] = [];
              return;
            }
            const names = await Promise.all(
              residentUrls.map(async (url) => {
                const match = url.match(/\/people\/(\d+)\/?$/);
                if (!match) return 'Desconocido';
                try {
                  const p = await getPerson(Number(match[1]));
                  return p?.name || 'Desconocido';
                } catch (err) {
                  console.error('Error residente', err);
                  return 'Desconocido';
                }
              })
            );
            map[planet.name] = names;
          })
        );
        setPlanetsMap(map);
        setTotalPages(Math.max(1, Math.ceil((data.count || 0) / 10)));
      } catch (err) {
        console.error(err);
        if (mounted) setError('Error cargando planetas');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [page]);

  if (loading) return <p>Cargando planetas...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="planets-list">
      <h2>Planetas de Star Wars</h2>
      <div className="planets-grid">
        {Object.entries(planetsMap).map(([planet, residents]) => (
          <div key={planet} className="planet-card">
            <h3>{planet}</h3>
            <h4>Residentes:</h4>
            <ul>
              {residents && residents.length > 0 ? residents.map((r) => <li key={r}>{r}</li>)
                : <li>Sin residentes conocidos</li>}
            </ul>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Anterior</button>
        <span>Página {page} de {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Siguiente</button>
      </div>
    </div>
  );
};