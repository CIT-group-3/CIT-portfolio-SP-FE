import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import HomePage from './pages/HomePage.tsx'
import PersonPage from './pages/PersonPage.tsx'
import TitlePage from './pages/TitlePage.tsx'
import SearchPage from './pages/SearchPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import AuthProvider from './components/AuthProvider.tsx'
import LoginPage from './pages/LoginPage.tsx'
import RegisterPage from './pages/RegisterPage.tsx'
import MyPage from './pages/MyPage.tsx'
import RequireAuth from './components/RequireAuth.tsx'

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/people/:id" element={<PersonPage />} />
            <Route path="/titles/:id" element={<TitlePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<RequireAuth />}>
              <Route path="/my-page" element={<MyPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
