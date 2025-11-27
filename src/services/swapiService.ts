import axios from 'axios';

const API_BASE = 'https://swapi.dev/api';

export const getPeople = async (page: number = 1) => {
  const resp = await axios.get(`${API_BASE}/people/?page=${page}`);
  return resp.data;
};

export const getPerson = async (id: number) => {
  const resp = await axios.get(`${API_BASE}/people/${id}/`);
  return resp.data;
};

export const getPlanets = async (page: number = 1) => {
  const resp = await axios.get(`${API_BASE}/planets/?page=${page}`);
  return resp.data;
};

/**
 * Devuelve todos los personajes (todas las páginas) como { results: [...], count }
 * Realiza la primera petición para obtener count y lanza las siguientes en paralelo.
 */
export const getAllPeople = async () => {
  const first = await getPeople(1);
  const count = first.count || 0;
  const perPage = Array.isArray(first.results) ? first.results.length : 10;
  const totalPages = Math.max(1, Math.ceil(count / perPage));
  const all: any[] = Array.isArray(first.results) ? [...first.results] : [];

  if (totalPages > 1) {
    const requests = [];
    for (let p = 2; p <= totalPages; p++) requests.push(getPeople(p));
    const responses = await Promise.all(requests);
    for (const r of responses) {
      if (r && Array.isArray(r.results)) all.push(...r.results);
    }
  }

  return { results: all, count };
};