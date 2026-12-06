import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MainScreen from './pages/MainScreen';
import LoginScreen from './pages/LoginScreen';
import ProblemDetail from './pages/ProblemDetail';
import ProblemListScreen from './pages/ProblemListScreen';
import CodeSubmitScreen from './pages/CodeSubmitScreen';
import CodeSubmitStatusScreen from './pages/CodeSubmitStatusScreen';
import SetHandleScreen from './pages/SetHandleScreen';
import SocialAuthRedirect from './pages/SocialAuthRedirect';
import UserCodeDetail from './pages/UserCodeDeatil';
import InfoScreen from './pages/InfoScreen';
import { UserProvider } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <UserProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<MainScreen />} />
                <Route path="/info" element={<InfoScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/problems" element={<ProblemListScreen />} />
                <Route path="/problems/:id" element={<ProblemDetail />} />
                <Route path="/problems/submit/:id" element={<CodeSubmitScreen />} />
                <Route path="/submissions" element={<CodeSubmitStatusScreen />} />
                <Route path="/submissions/detail" element={<UserCodeDetail />} />
                <Route path="/set-handle" element={<SetHandleScreen />} />
                <Route path="/oauth/callback" element={<SocialAuthRedirect />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </UserProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;