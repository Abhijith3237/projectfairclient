import React, { useEffect, useState } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import ProjectCard from '../Component/ProjectCard'
import { getHomeProjectAPI } from '../services/allApi'
import { toast } from 'react-toastify'




function Landing() {
   const [homeProjects,setHomeProjects]=useState([])
   const navigate=useNavigate()
   useEffect(() => {
      getHomeProjects()
   }, [])
   
   const getHomeProjects=async()=>{
    try{
     const result=await getHomeProjectAPI()
     console.log(result);
     setHomeProjects(result.data)
     

    }catch(err){
      console.log(err);
      
    }
   }
   const handleProject=()=>{
     if(sessionStorage.getItem("token")){
      navigate('/project')
     }else{
      toast.warning("please login to explore more projects")
     }
   }

  return (
    <>
      {/* first section */}
      <Row>
        <Col lg={6} md={6} sm={12}>

          <div className='mt-5'>
            <h1 style={{ fontFamily: "Courgette" }}><i class="fa-brands fa-docker text-info ms-5 mt-5"></i> Project Fair</h1>
            <p className='ms-5 text-dark' style={{ fontFamily: 'Libartinus Mono' }}>Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Facilis, odio recusandae? At veniam reiciendis quidem animi ut harum nihil quam, alias error natus sapiente? Facilis, quae? Consequatur aliquam tenetur illo.</p>
            {
              sessionStorage.getItem("token") ?
                <Link to={'/dashbord'}>  <button className='btn btn-success ms-5'>Manage Your Project</button></Link>
                :
                <Link to={'/login'}>  <button className='btn btn-success ms-5'>Start to explore</button></Link>

            }

          </div>
        </Col>
        <Col md={6} sm={12}>
          <img src="https://cdni.iconscout.com/illustration/premium/thumb/group-discussion-illustration-download-in-svg-png-gif-file-formats--composition-round-speech-pack-people-illustrations-2708924.png" alt="" />
        </Col>
      </Row>

      {/* section 2 */}

      <div>
        <h1 className='text-center mb-5' style={{ fontFamily: "Courgette" }}>Explore Our Projects</h1>
        <marquee>
          <div className='d-flex'>
           {
            homeProjects?.length>0&&
            homeProjects?.map(pro=>(
               <div className='me-5'>
              <ProjectCard project={pro} />
            </div>
            ))
           }
          </div>
        </marquee>
        <div className='text-center mt-4'>
          <button onClick={handleProject} className='btn btn-link'>Click here to View more Project</button>

        </div>
      </div>


      {/* section 3 */}

      <h1 className='text-center mt-5' style={{ fontFamily: "Courgette" }}>Our Testimonials</h1>

      <div className='row d-flex mt-5 mb-5' style={{ paddingLeft: "100px" }}>
        <div className='col-lg-4'>
          <Card style={{ width: '16rem' }}>
            <Card.Img variant="top" src="https://static.vecteezy.com/system/resources/previews/011/490/381/original/happy-smiling-young-man-avatar-3d-portrait-of-a-man-cartoon-character-people-illustration-isolated-on-white-background-vector.jpg" />
            <Card.Body className='text-center'>
              <Card.Title>Max Miller</Card.Title>
              <Card.Text>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
              </Card.Text>
              <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>

            </Card.Body>
          </Card>
        </div>


        <div className='col-lg-4'>
          <Card style={{ width: '16rem' }}>
            <Card.Img variant="top" src="https://img.freepik.com/premium-psd/approachable-female-cartoon-avatar-with-arms-crossed-generative-ai_92753-21977.jpg?w=2000" />
            <Card.Body className='text-center'>
              <Card.Title>Nitara</Card.Title>
              <Card.Text>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
              </Card.Text>
              <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>

            </Card.Body>
          </Card>
        </div>
        <div className='col-lg-4'>
          <Card style={{ width: '16rem' }}>
            <Card.Img variant="top" src="https://cdn3d.iconscout.com/3d/premium/thumb/artist-avatar-3d-icon-download-in-png-blend-fbx-gltf-file-formats--painter-female-creative-pack-people-icons-9707847.png" />
            <Card.Body className='text-center'>
              <Card.Title>Jain</Card.Title>
              <Card.Text>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
                <i class="fa-solid fa-star fs-4" style={{ color: " #FFD43B" }}></i>
              </Card.Text>
              <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>

            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  )
}

export default Landing
