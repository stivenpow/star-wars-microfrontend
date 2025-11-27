import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PeopleDetail from '../components/PeopleDetail/PeopleDetail';
import swapiService from '../services/swapiService';

const PeopleDetailPage = () => {
    const { id } = useParams();
    const [person, setPerson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPerson = async () => {
            try {
                const data = await swapiService.getPerson(id);
                setPerson(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPerson();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            {person && <PeopleDetail person={person} />}
        </div>
    );
};

export default PeopleDetailPage;