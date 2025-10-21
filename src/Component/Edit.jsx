import React, { useContext, useEffect, useState } from 'react'
import { Button, Modal } from 'react-bootstrap';
import SERVER_URL from '../services/serverUrl';
import { toast } from 'react-toastify';
import { editProjectResponseContext } from '../context/ContextAPI';
import { EditProjectAPI } from '../services/allApi';


function Edit({project}) {

const [projectDetails, setProjectDetails] = useState({ title: project?.title, languages: project?.languages, github: project?.github, website: project?.website, overview: project?.overview, projectImg: ""  })
    console.log(projectDetails);
  
    const [imgFileStatus, setImgFileStatus] = useState(false)
  
    const [preview, setPreview] = useState("")


    const [show, setShow] = useState(false);

        const {setEditResponse}=useContext(editProjectResponseContext)


    
      useEffect(() => {
        if(projectDetails.projectImg.type=="image/png" || projectDetails.projectImg.type=="image/jpg" || projectDetails.projectImg.type=="image/jpeg"){
          setImgFileStatus(true)
          setPreview(URL.createObjectURL(projectDetails.projectImg))
        }else{
          setPreview("")
          setImgFileStatus(false)
          setProjectDetails({...projectDetails,projectImg:""})
        }
      }, [projectDetails.projectImg])
      
    const handleClose = () =>{

         setShow(false);
         setProjectDetails({title: project?.title, languages: project?.languages, github: project?.github, website: project?.website, overview: project?.overview, projectImg: "" })
      }
     
      const handleShow = () => {
        setShow(true);
         setProjectDetails({title: project?.title, languages: project?.languages, github: project?.github, website: project?.website, overview: project?.overview, projectImg: "" })

      }

       const handleUpdate=async()=>{
          const {title,languages,github,website,overview,projectImg}=projectDetails
          if(title&& languages&& github&& website&& overview){
      
            // reqbody
            const reqBody=new FormData()
            reqBody.append("title",title)
            reqBody.append("languages",languages)
            reqBody.append("github",github)
            reqBody.append("website",website)
            reqBody.append("overview",overview)
            reqBody.append("projectImg",preview?projectImg:project?.projectImg)
      
            // reqHeader
            const token=sessionStorage.getItem("token")
            if(token){
              const reqHeader={
                "content-type":preview?"multipart/form-data":"application/json",
                "authorization":`Bearer ${token}`
              }  
              try{
                const result=await EditProjectAPI(project?._id,reqBody,reqHeader)
                console.log(result);
                if(result.status==200){
                  handleClose()
                  setEditResponse(result)
                }
                

              } catch(err){
                console.log(err);
                
              } 
            }
      
          }else{
            toast.warning("please enter the feild completely")
          }
        }
  return (
    <>
    <button onClick={handleShow} className='btn'><i className="fa-solid fa-edit text-primary fa-lg  "></i></button>

       <Modal size='lg'
              show={show}
              onHide={handleClose}
              backdrop="static"
              keyboard={false}
            >
              <Modal.Header closeButton>
                <Modal.Title className='text-info fs-2'>Project Details!!!</Modal.Title>
              </Modal.Header>
              <Modal.Body>
             
              <div className='row'>
            <div className='col-lg-2'>
              <label>
                <img className='img-fluid ' src={preview?preview:`${SERVER_URL}/uploads/${project?.projectImg}`} alt="" style={{ width: '200px' }} />
                <input onChange={(e) => setProjectDetails({ ...projectDetails, projectImg: e.target.files[0] })} type="file" style={{ display: 'none' }} /></label>
              {!imgFileStatus && <p className='text-warning mt-1'>*Upload image (jpg/jpeg/png) files only</p>
              }
            </div>




            <div className='col-lg-10'>
              <div className='mb-2'>
                <input onChange={(e) => setProjectDetails({ ...projectDetails, title: e.target.value })} type="text" className='form-control' placeholder='project title' value={projectDetails?.title} />

              </div>

              <div className='mb-2'>
                <input onChange={(e) => setProjectDetails({ ...projectDetails, languages : e.target.value })} type="text" className='form-control' placeholder='Language Used' value={projectDetails?.languages} />

              </div>
              <div className='mb-2'>
                <input onChange={(e) => setProjectDetails({ ...projectDetails, github: e.target.value })} type="text" className='form-control' placeholder='Github Link' value={projectDetails?.github} />

              </div>
              <div className='mb-2'>
                <input onChange={(e) => setProjectDetails({ ...projectDetails, website: e.target.value })} type="text" className='form-control' placeholder='Website Link' value={projectDetails?.website}/>

              </div>
            </div>
            <div className='mb-2'>
              <textarea onChange={(e) => setProjectDetails({ ...projectDetails, overview: e.target.value })} type="text" className='form-control' placeholder='Project Overview' value={projectDetails?.overview} />

            </div>
          </div>

              
      
             
             
            
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  Cancel
                </Button>
                <Button onClick={handleUpdate} className='bg-danger' variant="primary">Update</Button>
              </Modal.Footer>
            </Modal>
      

      
    </>
  )
    
  
}

      
  

export default Edit
