import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPerson } from '../../services/swapiService';
import './PeopleDetail.css';

export const PeopleDetail: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [person, setPerson] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('ID no proporcionado');
      setLoading(false);
      return;
    }
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPerson(Number(id));
        if (!mounted) return;
        setPerson(data);
      } catch (err: any) {
        console.error(err);
        if (mounted) setError('Error cargando personaje');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <div><Link to="/people">← Volver</Link><p>{error}</p></div>;
  if (!person) return <div><Link to="/people">← Volver</Link><p>Personaje no encontrado</p></div>;

  return (
    <div className="people-detail">
      <Link to="/people">← Volver</Link>
      <div className="detail-card">
        <h1>{person.name}</h1>
        <div className="detail-grid">
          <div><strong>Altura:</strong> {person.height}</div>
          <div><strong>Peso:</strong> {person.mass}</div>
          <div><strong>Ojos:</strong> {person.eye_color}</div>
          <div><strong>Pelo:</strong> {person.hair_color}</div>
          <div><strong>Piel:</strong> {person.skin_color}</div>
          <div><strong>Género:</strong> {person.gender}</div>
          <div><strong>Año de nacimiento:</strong> {person.birth_year}</div>
        </div>
      </div>
    </div>
  );
};