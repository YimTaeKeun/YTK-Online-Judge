import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainScreen from './pages/MainScreen'
import LoginScreen from './pages/LoginScreen'
import ProblemDetail from './pages/ProblemDetail'
import ProblemListScreen from './pages/ProblemListScreen'

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainScreen />}/>
          <Route path='/login' element={<LoginScreen />}/>
          <Route path='/problem' element={<ProblemListScreen/>}/>
        </Routes>
      </BrowserRouter>
  )
}

export default App
