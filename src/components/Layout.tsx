import { Container, Navbar } from "react-bootstrap";
import { Link, Outlet } from "react-router";

function Layout() {

    return (
        <>
            <Navbar bg="dark" variant="dark">
                <Container>
                    <Navbar.Brand as={Link} to={"/"}>
                        rucMDB
                    </Navbar.Brand>
                </Container>
            </Navbar>

            <Container className="mt-4">
                <Outlet />
            </Container>
        </>
    )
}

export default Layout