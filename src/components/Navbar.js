import React from "react";
import { Link } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { IoLogOut } from "react-icons/io5";
function AppNavbar() {
  // Assuming you have a user object with a profile picture URL
  function handleLogout() {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      // Perform logout action
      // For example, clear local storage or perform any other logout logic
      // After logout, you can redirect the user to the login page
      window.location.href = "/LiveExShieldOnBoarding/login";
    } else {
      // User canceled logout
      // Do nothing or handle as needed
    }
  }
  return (
    <Navbar bg="light" expand="lg" variant="light">
      <Navbar.Brand as={Link} to="/home" className="ms-3">
        <img
          src={require("../assets/images/clogo.png")}
          alt="Company Logo"
          width="auto"
          height="30"
          className="d-inline-block align-top"
        />
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/profile">
            Profile
          </Nav.Link>
          <Nav.Link as={Link} to="/proofofdocs">
            Proof of Documents
          </Nav.Link>
          <Nav.Link as={Link} to="/identificationdocs">
            Identification Documents
          </Nav.Link>
          <Nav.Link as={Link} to="/appointment">
            Appointment
          </Nav.Link>
          <Nav.Link as={Link} to="/alert">
            Alert/Notification
          </Nav.Link>
          <Nav.Link as={Link} to="/support">
            Support
          </Nav.Link>
        </Nav>
        <a href="#logout" className="logout-icon" onClick={handleLogout}>
          <IoLogOut
            style={{ height: 40, width: "auto", color: "rgb(223, 78, 78)" }}
          />
        </a>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default AppNavbar;
