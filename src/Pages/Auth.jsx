import React, { useContext, useState } from 'react'
import { Col, Row, Spinner, } from 'react-bootstrap'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../services/allApi'
import { toast } from 'react-toastify'
import { tokenAuthenticationContext } from '../context/ContextAPI'




function Auth({ insideRegister }) {
  const [userData, setUserData] = useState({ name: "", email: "", password: "" })
  console.log(userData);

  const [logedIn,setLogedIn]=useState(false)

  const {setIsAuthorized}=useContext(tokenAuthenticationContext)

  const navigate=useNavigate()

  const handleRegister=async()=>{
   const {name,email,password}=userData
   if(name && email && password){
     try{
     const result=await registerAPI(userData)
      console.log(result);
       if(result.status==200){
        toast.success(`welcome ${result.data.name}...please login to explore our site`)
        navigate('/login')
        setUserData({name:"",email:"",password:""})
      }
      else{
        if(result.status==406){
          toast.error(result.response.data)
          setUserData({name:"",email:"",password:""})
        }
      }

    }catch(err){
      console.log(err);

    }
   
   }
   else{
    toast.warning("fill the form completely")

   }
    
  }

  const handleLOgin=async()=>{
    if(userData.email,userData.password){
      // API
      const result=await loginAPI(userData)
      console.log(result);

      if(result.status==200){
        sessionStorage.setItem("user",JSON.stringify(result.data.user))
        sessionStorage.setItem("token",result.data.token)
       setLogedIn(true)
       setTimeout(() => {
         setUserData({ name: "", email: "", password: "" })
        navigate('/')
        setLogedIn(false)
       }, 3000);
       setIsAuthorized(true)
      }else{
        if(result.status==404){
          toast.error(result.response.data)
          setUserData({ name: "", email: "", password: "" })

        }
      }
      
    }
    else{
      toast.warning("enter email and password")
    }
  }

  return (
    <>
      <div style={{ minHeight: '100vh' }}>
        <div className='border rounded shadow m-5'>
          <Row>
            <Col lg={6} md={6} sm={12}>
              <img className='m-4' src="https://tse3.mm.bing.net/th/id/OIP.Dm8NOzUQtHv2StRmx_hfTQHaGZ?w=2022&h=1747&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" width={400} />
            </Col>
            <Col lg={6} md={6} sm={12}>

              <h2 style={{ fontFamily: "Courgette" }}><i class="fa-brands fa-docker text-info ms-5 mt-5"></i> Project Fair</h2>
              <p>Sign {insideRegister ? 'Up' : 'In'} To Your Account</p>


              {
                insideRegister &&
                <div className='mb-2 me-5'>
                  <input onChange={(e) => setUserData({ ...userData, name: e.target.value })} value={userData.name} type="text" placeholder='UserName' className='form-control' />
                </div>}
              <div className='mb-2 me-5'>
                <input onChange={(e) => setUserData({ ...userData, email: e.target.value })} value={userData.email} type="text" placeholder='Email Address' className='form-control' />
              </div>
              <div className='mb-2 me-5'>
                <input onChange={(e) => setUserData({ ...userData, password: e.target.value })} value={userData.password} type="text" placeholder='Password' className='form-control' />
              </div>


              <div className='me-5'>
                {

                  insideRegister ?
                    <button  onClick={handleRegister}  className='btn w-100 text-light bg-success'>Sign Up</button> :
                    <button onClick={handleLOgin} className='btn w-100 text-light  bg-success'>Sign In {logedIn &&<Spinner animation="border" variant="light" />}</button>
                }
              </div>
              {
                insideRegister ?
                  <p className='mt-2'>Already have an account? <Link to={'/login'}> Login</Link></p> :
                  <p className='mt-2'>Don't  have an account? <Link to={'/register'}>Register</Link></p>}

            </Col>
          </Row>
        </div> <br />
      </div>
    </>
  )
}

export default Auth
