import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';
import Horloge from './Horloge';
import  './App.css';

function App() {
  return (
    <div className="container">
      <h1>TP Hooks Avancés </h1>

      <div className="card">
        <h2>Compteur (useReducer)</h2>
        <Compteur />
      </div>

      <div className="card">
        <h2>Focus Input (useRef)</h2>
        <FocusInput />
      </div>

      <div className="card">
        <h2>Compteur de rendus</h2>
        <CompteurRendu />
      </div>

      <div className="card">
        <h2>Liste API (useFetch)</h2>
        <ListeArticles />
      </div>

      <div className="card">
        <h2>Timer</h2>
        <Timer />
      </div>

      <div className="card">
        <h2>Horloge</h2>
        <Horloge />
      </div>
    </div>
  );
}

export default App;