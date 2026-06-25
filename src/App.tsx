import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainScreen from './pages/MainScreen'
import LoginScreen from './pages/LoginScreen'
import ProblemDetail from './pages/ProblemDetail'
import ProblemListScreen from './pages/ProblemListScreen'
import CodeSubmitScreen from './pages/CodeSubmitScreen'
import CodeSubmitStatusScreen from './pages/CodeSubmitStatusScreen'

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainScreen />}/>
          <Route path='/login' element={<LoginScreen />}/>
          <Route path='/problem' element={<ProblemListScreen/>}/>
          <Route path='/problems/submit' element={<CodeSubmitScreen />}/>
          <Route path='/submissions' element={<CodeSubmitStatusScreen />}/>
        </Routes>
      </BrowserRouter>
  )
}

export default App
