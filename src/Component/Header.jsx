import React, { useContext } from 'react'
import { Button, Container, Navbar } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { tokenAuthenticationContext } from '../context/ContextAPI'


function Header() {
  const {setIsAuthorized}=useContext(tokenAuthenticationContext)
  const navigate = useNavigate()
  const handleLogout = () => {
    sessionStorage.clear()
    navigate('/login')
    setIsAuthorized(false)
  }
  return (
    <div>
      <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand style={{ fontFamily: 'Dancing Script' }} href="/"><i class="fa-brands fa-docker text-info fs-3"></i> Project Fair</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Button onClick={handleLogout} style={{ backgroundColor: 'info', color: 'white' }}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
