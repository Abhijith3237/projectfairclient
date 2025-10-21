import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Profile from '../Component/Profile'
import View from '../Component/View'



function Dashbord() {

 const [userName,setUserName]=useState("")

 useEffect(() => {
   if(sessionStorage.getItem("user")){
    setUserName(JSON.parse(sessionStorage.getItem("user")).name)
   }else{
    setUserName("")
   }
 }, [])
 
  return (
    <>

      <div className='ms-4 container-fluid'>
        <Row>
          <Col lg={8} md={8} sm={12}>

            <h1 className='mt-3 ,ms-3' style={{ fontFamily: "Courgette" }}>Welcome <span className='text-success'>{userName}</span></h1>


            <View />
          </Col>
          <Col lg={3} md={3} sm={12}>
            <Profile />
          </Col>
        </Row>
      </div>
    </>
  )
}

export default Dashbord
