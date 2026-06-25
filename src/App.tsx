import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainScreen from './pages/MainScreen'
import LoginScreen from './pages/LoginScreen'
import ProblemDetail from './pages/ProblemDetail'
import ProblemListScreen from './pages/ProblemListScreen'
import CodeSubmitScreen from './pages/CodeSubmitScreen'
import CodeSubmitStatusScreen from './pages/CodeSubmitStatusScreen'
import SetHandleScreen from './pages/SetHandleScreen'
import SocialAuthRedirect from './pages/SocialAuthRedirect'

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainScreen />}/>
          <Route path='/login' element={<LoginScreen />}/>
          <Route path='/problems' element={<ProblemListScreen/>}/>
          <Route path='/problems/:id' element={<ProblemDetail />} />
          <Route path='/problems/submit' element={<CodeSubmitScreen />}/>
          <Route path='/submissions' element={<CodeSubmitStatusScreen />}/>
          <Route path='/set-handle' element={<SetHandleScreen />} />
          <Route path='/oauth/callback' element={<SocialAuthRedirect />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
