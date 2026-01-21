import { useSelector } from "react-redux";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser, toggleLogin, toggleRegister } from "../redux/actions/authActions";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../redux/actions/authActions";

const LoginRegister = () => {
  const login = useSelector((state) => state.authReducer.login);
  const register = useSelector((state) => state.authReducer.register);
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  //get url path  to determine whether to show login or register form

  const path = window.location.pathname;
  const dispatch = useDispatch();
  if (path === "/login" && !login) {
    dispatch(toggleLogin());
  } else if (path === "/register" && !register) {
    dispatch(toggleRegister());
  }

  const navigate = useNavigate();

    // register new user
    const handleRegisterSubmit = (e) => {
        e.preventDefault();
       dispatch(registerUser(registerData))
        .then(() => {
          setRegisterData({
            username: "",
            email: "",
            password: "",
          });
          navigate('/login');
          dispatch(toggleLogin());
        })
        .catch((error) => {
          console.error("Registration failed:", error);
        });

    };

    //login user

    const handleLoginSubmit = (e) => {
        e.preventDefault();

        dispatch(loginUser(loginData))
        .then(() => {
          setLoginData({
            username: "",
            password: "",
          });
          navigate('/');
        })
        .catch((error) => {
          console.error("Login failed:", error);
        });
    }

  return (
    <>
      {login && (
        <Form className="mt-4 w-50 mx-auto" onSubmit={handleLoginSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="username"
              placeholder="Enter username"
              value={loginData.username}
              name="username"
              onChange={handleLoginChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={loginData.password}
              name="password"
              onChange={handleLoginChange}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            LogIn
          </Button>
        </Form>
      )}

      {register && (
        <Form className="mt-4 w-50 mx-auto" onSubmit={handleRegisterSubmit}>
          <Form.Group className="mb-3" >
            <Form.Label>Username</Form.Label>
            <Form.Control 
              type="username" 
              placeholder="Enter username"
              value={registerData.username}
              name="username"
              onChange={handleRegisterChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={registerData.email}
              name="email"
              onChange={handleRegisterChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={registerData.password}
              name="password"
              onChange={handleRegisterChange}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Register
          </Button>
        </Form>
      )}
    </>
  );
};

export default LoginRegister;
