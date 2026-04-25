// import the css file for styling
import './App.css';

// import navigation bar component
import NavBar from './components/NavBar';

//import the pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// You will need to import the following for react-router to work
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <NavBar />
        <Routes>
          {/** Routes will be your canvas to display different elements
           * path ->  URL address to match
           * element -> the react component to show
           */}
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
