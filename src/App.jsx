import Header from './components/Header';
import Sobre from './components/Sobre';
import Projetos from './components/Projetos';
import Contato from './components/Contato';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Sobre />
      <Projetos />
      <Contato />
    </div>
  );
}

export default App;