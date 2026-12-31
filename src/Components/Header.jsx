import React from 'react'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <Navbar style={{ backgroundColor: '#1710a3' ,height:'70px'}}>
      <Container>
        <Navbar.Brand className="text-white text-center fw-bold fs-4">
          Random User Generator
        </Navbar.Brand>


            <div className="ms-auto">
                <Link to="/" className="btn btn-outline-light me-2">
                    Home
                </Link>

                <Link to="/saved" className="btn btn-outline-light">
                    Saved Profiles
                </Link>
            </div>
      </Container>
    </Navbar>
  )
}

export default Header