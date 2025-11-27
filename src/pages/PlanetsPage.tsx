import React, { useEffect, useState } from 'react';
import PlanetsList from '../components/PlanetsList/PlanetsList';
import { fetchPlanets } from '../services/swapiService';

const PlanetsPage = () => {
    const [planets, setPlanets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getPlanets = async () => {
            try {
                const data = await fetchPlanets();
                setPlanets(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getPlanets();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h1>Planets</h1>
            <PlanetsList planets={planets} />
        </div>
    );
};

export default PlanetsPage;