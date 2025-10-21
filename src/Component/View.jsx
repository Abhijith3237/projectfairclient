import React, { useContext, useEffect, useState } from 'react'
import Add from './Add'
import Edit from './Edit'
import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import { deleteProjectAPI, getUserProjectAPI } from '../services/allApi'
import { addProjectResponseContext, editProjectResponseContext } from '../context/ContextAPI'


function View() {

  const [userProjects,setUserProjects]=useState([])

  const{addResponse}=useContext(addProjectResponseContext)

  const{editResponse}=useContext(editProjectResponseContext)

  useEffect(() => {
    
  getUserProjects()
    
  }, [addResponse,editResponse])
  

  const getUserProjects=async()=>{
    const token=sessionStorage.getItem("token")
    if(token){
      const reqHeader={
        "content-type":"application/json",
        "authorization":`Bearer ${token}`

      }
      try{
        const result=await getUserProjectAPI(reqHeader)
        console.log(result);
        setUserProjects(result.data)
        

      }
      catch(err){
        console.log(err);
        

      }
    }
  }
  const deleteProject=async(id)=>{
   
      const token=sessionStorage.getItem("token")
    if(token){
      const reqHeader={
        "content-type":"application/json",
        "Authorization":`Berear ${token}`

      }
    try{
      const result=await deleteProjectAPI(id,reqHeader)
      console.log(result);
      if(result.status==200){
        getUserProjects()
      }
      

    }catch(err){
      console.log(err);
      
    }

  }
  }

  return (
    <>
      <div className='d-flex justify-content-between'> 
        <h3 style={{ fontFamily: 'Libartinus Mono' }}>All Projects</h3>
        < Add />
      </div>

      <div className='mt-3 col-lg-6 mb-4 w-100'>
      {userProjects?.length>0 ?  
        userProjects?.map(pro=>(  
        <div className='border border-2 border-danger p-3 rounded  d-flex align-items-center justify-content-between mt-4'>
          <h2 className='text-info'>{pro.title}</h2>
         <div className='d-flex align-items-center '> 
         <Edit  project={pro}/>
         <button className='btn'><i className="fa-brands fa-github  ms-3 fa-lg text-primary me-2"></i></button>
         <button onClick={()=>deleteProject(pro?._id)}  className='btn ' ><i className='fa-solid fa-trash text-danger'></i></button>
          </div>
          
             
        </div>
        ))
        :
        <div className='terxt-danger fw-bold mt-3'>no project added yet</div>
        }
     </div>
      
      
    </>
  )
}

export default View
