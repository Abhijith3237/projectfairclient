import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Link } from 'react-router-dom';
import SERVER_URL from '../services/serverUrl';





function ProjectCard({project}) {
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
     <div>
         <Card style={{ width: '15rem' }}>
      <Card.Img onClick={handleShow} variant="top" height={200} src={`${SERVER_URL}/uploads/${project.projectImg}`} />
      <Card.Body>
        <Card.Title className='text-center' >{project?.title}</Card.Title>
      </Card.Body>
    </Card>
     </div>

      

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton  style={{fontFamily:'Libartinus Mono'}}>
          <Modal.Title className='text-info'>Project Details !!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Row>
                <Col lg={3} md={6} sm={12}>
                <img src="https://as1.ftcdn.net/v2/jpg/01/34/71/50/1000_F_134715088_E1IQ5VI7vBUqz6rezZUwf7N9YYpg09S5.jpg" alt="" className='img-fluid' />
                </Col>

          <Col lg={9} md={6} sm={12}>

          
          <div style={{fontFamily:"Dancing Script"}}>
            <h3 className='text-success'>{project?.title}</h3>
          <h5>Languages : <span style={{color:"brown"}}>{project?.languages}</span></h5>
          <h5>OverView : <span style={{fontSize:'15px',color:"brown"}}>{project?.overview}</span></h5>
          </div>
          </Col>
            </Row>
        </Modal.Body>
        <Modal.Footer>
          <Link to={project?.github}>
            <Button variant="secondary" onClick={handleClose} className='px-5' style={{backgroundColor:"violet"}}>
              <i class="fa-brands fa-github text-light"></i>
            </Button>
          </Link>
          <Link to={project?.website}>
            <Button variant="primary" onClick={handleClose} className='px-5' style={{backgroundColor:"blue"}}>
             <i class="fa-solid fa-link text-light"></i>
            </Button>
          </Link>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ProjectCard
