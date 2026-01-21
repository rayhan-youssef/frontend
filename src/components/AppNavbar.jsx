import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toggleLogin, toggleRegister } from '../redux/actions/authActions';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const AppNavbar = () => {
  const dispatch = useDispatch();

const user = useSelector((state) => state.authReducer.user);
const nagivate = useNavigate();

const handleLogout = () => {
  // Implement logout functionality here
  dispatch({ type: 'LOGOUT_SUCESS' }) 
  nagivate('/home');
};


  return (
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">MERN-App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link  as={Link}  to = "/home">Home</Nav.Link>

            {user && 
            <>
            <Nav.Link as={Link} to="/Products">Product</Nav.Link>
            <Nav.Link as={Link} to="/AddProduct">Add Product</Nav.Link>
            </>
            }

            {!user ?
            <Nav className='  ' >
            <Nav.Link  as={Link}  to = "/login" onClick={() => dispatch (toggleLogin())}>Login</Nav.Link>
            <Nav.Link  as={Link}  to = "/register" onClick={() => dispatch (toggleRegister())}>Register</Nav.Link>
            </Nav> 
            :  <Nav.Link as={Link} to="/logout" onClick={handleLogout}>Logout</Nav.Link>


            }

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  )
}

export default AppNavbar
