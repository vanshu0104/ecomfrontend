import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/esm/Container";
import { useAuth } from "../context/auth";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useAuth();
  let navigate = useNavigate();

  function loginuser(e) {
    e.preventDefault();
    let u = { email, password };
    fetch("https://ecommback-wmlf.onrender.com/auth/login", {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(u),
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert("User logged in Successfully...");
        setAuth({
          user: res2.user,
          token: res2.token,
        });
        localStorage.setItem("auth", JSON.stringify(res2));
        navigate("/");
      });
    });
  }
  return (
    <div>
      <Container className="text-center">
        <h2 className="text-center my-4">Sign In Form</h2>
        <Form onSubmit={loginuser} className="w-25 mx-auto d-block">
          <Form.Group className="mb-3" controlId="formGroupEmail">
            <Form.Control
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupPassword">
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="my-4">
            Submit
          </Button>
          <Link
            to="/forgotpass"
            className="ms-4 text-secondary text-decoration-none"
          >
            Forgot Password?
          </Link>
        </Form>
      </Container>
    </div>
  );
}

export default Signin;
