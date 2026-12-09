import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import CreateExercisePage from './pages/CreateExercisePage';
import EditExercisePage from './pages/EditExercisePage';
import { ExerciseProvider } from './components/ExerciseContext';

function App() {

  return (
    <>
      <header className="header">
        <h1>Exercise Tracker</h1>
        <p>Full Stack MERN App Demonstration</p>
      </header>
      <ExerciseProvider>
        <div className='app'>
          
          <Router>
            <Navigation/>
            <Routes>
              
              <Route path="/" element={<HomePage />}></Route>
              <Route path="/create-exercise" element={ <CreateExercisePage />}></Route>
              <Route path="/edit-exercise" element={ <EditExercisePage />}></Route>
          </Routes>
          </Router>
          
        </div>
      </ExerciseProvider>
      <footer>
        <p>&copy; 2026 - Wesley Tsai</p>
      </footer>
    </>
  )
}


export default App
