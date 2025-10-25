import { Navbar, Container, Nav, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function NavBar() {
  // load initial theme from localStorage or default to light
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // whenever theme changes, apply to <body> and save to localStorage
  useEffect(() => {
    document.body.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Navbar 
      bg={theme === "light" ? "light" : "dark"}
      variant={theme === "light" ? "light" : "dark"}
      expand="lg"
      
      className="shadow-sm   fixed-top py-2"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className=" d-flex align-items-center">
         <div
            className="bg-primary text-white rounded-3  d-flex align-items-center justify-content-center me-2"
            style={{ width: "32px", height: "32px" }}
          >
            S
          </div>
          <span className="fw-bold">Shukri Redi</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
         
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="#hero">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#Skills">Skills</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#Testimonials">Testimonials</Nav.Link>
            <Nav.Link href="#Contact">Contact me</Nav.Link>
            
          </Nav>
           {/* Theme Switch */}
          <div
           onClick={toggleTheme}
           style={{
           cursor: "pointer",
           fontSize: "1.1rem",
           marginLeft: "1rem",
           }}
         >
       {theme === "light" ? <FaMoon /> : <FaSun />}
      </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
