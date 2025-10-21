import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import SERVER_URL from '../services/serverUrl';
import { toast } from 'react-toastify';
import { EditProfileAPI } from '../services/allApi';


function Profile() {
   const [open, setOpen] = useState(false);
   const [userDetails,setUserDetails]=useState({name:"",email:"",password:"",github:"",linkedin:"",profile:""})
   const [existingImg,setExistingImg]=useState("")
   const [preview,setPreview]=useState("")
useEffect(() => {
  if(sessionStorage.getItem("user")){
    const existingUser=JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({...userDetails,name:existingUser.name,email:existingUser?.email,password:existingUser?.password,github:existingUser.github,linkedin:existingUser.linkedin})
    setExistingImg(existingUser.profile)
   
    
  }
}, [open])

useEffect(() => {
  if(userDetails.profile){
    setPreview(URL.createObjectURL(userDetails.profile))
  }else{
    setPreview("")
  }
}, [userDetails.profile])

  const handleUpdate=async()=>{
    const {name,email,password,github,linkedin,profile}=userDetails
    if(name&&email&&password&&github&&linkedin){
      // api

       const reqBody=new FormData()
            reqBody.append("name",name)
            reqBody.append("email",email)
            reqBody.append("github",github)
            reqBody.append("linkedin",linkedin)
            reqBody.append("password",password)
          preview?  reqBody.append("profile", profile):reqBody.append("profile",existingImg)
      
            // reqHeader
            const token=sessionStorage.getItem("token")
            if(token){
              const reqHeader={
                "content-type":"multipart/form-data",
                "authorization":`Bearer ${token}`
              }
          
              try{

                const result=await EditProfileAPI(reqBody,reqHeader)
                console.log(result);
                if(result.status==200){
                     setOpen(!open)
                sessionStorage.setItem("user",JSON.stringify(result.data))
                }
             
               
      
              }catch(err){
                console.log(err);
                
      
              }
            }

    }else{
      toast.warning("fill the form completely")
    }
  }


  return (
    <>
   <div className='d-flex    justify-content-between pt-4 ps-5  '>
    <h3 className='text-danger fw-bold'>Profile</h3>
      <Button variant='info' 
          onClick={() => setOpen(!open)}
          aria-controls="example-collapse-text"
          aria-expanded={open}
        >
          
          <i class="fa-solid fa-chevron-down"></i>
        </Button>
   </div>
      <Collapse in={open} >
       <div id='example-collapse-text' className='shadow p-3 text-center rounded'>
        <label>
          {
            existingImg==""?
            <img src={preview?preview:"https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg"} style={{height:'100px',borderRadius:'50%'}} alt="" />
            :
            <img src={preview?preview:`${SERVER_URL}/uploads/${existingImg}`}  style={{height:'100px',borderRadius:'50%'}}  alt="" />
            }
        <input type="file" style={{display:'none'}} onChange={(e)=>setUserDetails({...userDetails,profile:e.target.files[0]})} />
        </label>

        
       <div className='mb-2 mt-2'> 
        <input onChange={(e)=>setUserDetails({...userDetails,github:e.target.value})} value={userDetails?.github}   type="text" className='form-control' placeholder='Github Link' />
        </div>
        <div className='mb-2'> 
        <input onChange={(e)=>setUserDetails({...userDetails,linkedin:e.target.value})} value={userDetails?.linkedin}  type="text" className='form-control' placeholder='Linkedin Link' />
        </div>
        <button onClick={handleUpdate} className='btn btn-danger w-100'>Update Profile</button>
       </div>
      </Collapse>
      
    </>
  )
}

export default Profile