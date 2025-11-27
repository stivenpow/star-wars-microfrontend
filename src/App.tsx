import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { PeopleList } from './components/PeopleList/PeopleList';
import { PeopleDetail } from './components/PeopleDetail/PeopleDetail';
import { PlanetsList } from './components/PlanetsList/PlanetsList';
import Header from './components/Header/Header';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/people" element={<PeopleList />} />
          <Route path="/people/:id" element={<PeopleDetail />} />
          <Route path="/planets" element={<PlanetsList />} />
          <Route path="/" element={<PeopleList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;