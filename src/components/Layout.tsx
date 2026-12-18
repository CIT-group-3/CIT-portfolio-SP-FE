
import { useEffect, useState } from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { apiGet, apiPost } from '../services/api'
import type { UserDto } from '../types/api'

function Layout() {
  const [user, setUser] = useState<UserDto | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    async function checkLogin() {
      try {
        const userData = await apiGet<UserDto>('/users/me')
        setUser(userData)
      } catch {
        setUser(null)
      }
    }

    checkLogin()
  }, [location.pathname])

  async function handleLogout() {
    try {
      await apiPost('/auth/logout', {})
      setUser(null)
      navigate('/')
    } catch {
      alert('Could not log out. Please try again.')
    }
  }

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">
            rucMDB
          </Navbar.Brand>

          <div className="ms-auto d-flex align-items-center gap-3">
            {user ? (
              <>
                <div className="d-flex align-items-center gap-2 text-white">
                  <div
                    className="rounded-circle bg-secondary d-flex align-items-center justify-content-center"
                    style={{
                      width: '38px',
                      height: '38px',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    {user.username.charAt(0).toUpperCase()}
                  </div>

                  <span>{user.username}</span>
                </div>

                <Link
                  to="/my-page"
                  className="btn btn-outline-light btn-sm"
                >
                  My Page
                </Link>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="btn btn-outline-light"
              >
                Log In
              </Link>
            )}
          </div>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Outlet />
      </Container>
    </>
  )
}

export default Layout
