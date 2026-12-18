import { Container, Navbar } from 'react-bootstrap'
import { Link, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.ts'
import SearchBar from './SearchBar.tsx'

function Layout() {


  const navigate = useNavigate()
  const { user, loading, logout } = useAuth()


  async function handleLogout() {
    try {
      await logout()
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

          <SearchBar />

          <div className="ms-auto d-flex align-items-center gap-3">
            {!loading && (user ? (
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
            ))}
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
