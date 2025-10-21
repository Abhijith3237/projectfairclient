import React, { useEffect, useState } from 'react'
import { getAllProjectAPI } from '../services/allApi'
import ProjectCard from '../Component/ProjectCard'

function Project() {

  const [projects, setProjects] = useState([])
  const [searchProject,setSearchProject]=useState("")

  useEffect(() => {
    getProject()
  }, [searchProject])


  const getProject = async () => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await getAllProjectAPI(searchProject,reqHeader)
        console.log(result);
        setProjects(result.data)

      } catch (err) {
        console.log(err);

      }
    }

  }
  return (
    <>
      <div className=' d-flex align-items-center justify-content-between px-5 my-6'>
        <h1 className='text-warning'>All Projects</h1>
        <input onChange={(e)=>setSearchProject(e.target.value)} type="text" placeholder='Search' className='form-control w-50' />
      </div>
      <div className='row'>
        {
          projects?.length > 0 ?
            projects.map(pro => (
              <div className='col-lg-3'>
                <div className='me-5'>
                  <ProjectCard project={pro} />
                </div>
              </div>
            ))
            :
            <div className='text-danger fw-bold mt-5'>No Projects Found</div>
        }
      </div>


    </>
  )
}

export default Project
