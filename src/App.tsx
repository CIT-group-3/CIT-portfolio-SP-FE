import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import HomePage from './pages/HomePage.tsx'
import PersonPage from './pages/PersonPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import MyPage from './pages/MyPage.tsx'
import LoginPage from './pages/LoginPage.tsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/people/:id" element={<PersonPage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/my-page" element={<MyPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
