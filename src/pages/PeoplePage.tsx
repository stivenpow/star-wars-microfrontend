import React, { useEffect, useState } from 'react';
import { getPlanets, getPerson } from '../services/swapiService';
import '../components/PlanetsList/PlanetsList.css';
import { PeopleList } from '../components/PeopleList/PeopleList';

export const PlanetsList = () => {
  const [planetsMap, setPlanetsMap] = useState<any>({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    getPlanets(page).then(async (data) => {
      const map: any = {};

      for (const planet of data.results) {
        const residents: string[] = [];
        for (const residentUrl of planet.residents) {
          const id = residentUrl.split('/')[5];
          try {
            const person = await getPerson(parseInt(id));
            residents.push(person.name);
          } catch (err) {
            console.error('Error fetching resident', err);
          }
        }
        map[planet.name] = residents;
      }

      setPlanetsMap(map);
      setTotalPages(Math.ceil(data.count / 10));
      setLoading(false);
    });
  }, [page]);

  return (
    <div className="planets-list">
      <h2>Planetas de Star Wars</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <>
          <div className="planets-grid">
            {Object.entries(planetsMap).map(([planet, residents]: any) => (
              <div key={planet} className="planet-card">
                <h3>{planet}</h3>
                <h4>Residentes:</h4>
                <ul>
                  {residents.length > 0 ? (
                    residents.map((resident: string) => (
                      <li key={resident}>{resident}</li>
                    ))
                  ) : (
                    <li>Sin residentes conocidos</li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Anterior
            </button>
            <span>Página {page} de {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export const PeoplePage = () => {
  return <PeopleList />;
};