import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import './App.css';
import { Carousel } from 'bootstrap';
import CardComponent from './components/CardComponent';
import HomePages from './pages/HomePages';
import CardsPages from './pages/CardsPages';
import TablesPages from './pages/TablesPages';
import PeoplePage from './pages/PeoplePage';
import DescriptionPage from './pages/DescriptionPage';

function App() {
  return (
    <Router>
    <div className="App d-flex flex-column min-vh-100">
      <header className="text-white py-3" style={{backgroundColor: 'rgba(81, 141, 83, 1)'}}>
   <div className="container">

    <div className="row align-items-center">
      <div className="col-md-6">
         <img src={logo} className="App-logo" alt="logo" style={{height: '40px'}}/>
         <span>Моё приложение</span>
      </div>
    <div className="col-md-6 text-end">
       <Link to="/" className="text-white text-decoration-none me-3">Главная страница</Link>
       <Link to="/cards" className="text-white text-decoration-none me-3">Лягушечки</Link>
        <Link to="/tables" className="text-white text-decoration-none me-3">Таблички</Link>
         <Link to="/human" className="text-white text-decoration-none me-3">Человеки</Link>
          <Link to="/description" className="text-white text-decoration-none me-3">Описание</Link>
    </div>
    </div>
   </div>
      </header>
    <main className="container my-5"> 
       <Routes>
         <Route path="/" element={<HomePages/>}/>
         <Route path="/cards" element={<CardsPages/>}/>
         <Route path="/tables" element={<TablesPages/>}/>
         <Route path="/human" element={<PeoplePage/>}/>
         <Route path="/description" element={<DescriptionPage/>}/>
       </Routes>
    </main>
      <footer className="py-3 mt-auto" style={{backgroundColor: 'rgba(208, 109, 109, 1)'}}>
        <div className="container">
           <div className="row align-items-center">
      <div className="col">
         <span>2025, курсы по Fronted</span>
      </div>
        </div>
        </div>
      </footer>
    </div>
    </Router>
  );
};

export default App;
