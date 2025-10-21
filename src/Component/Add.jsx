import { useContext, useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify'
import { addProjectAPI } from '../services/allApi';
import { addProjectResponseContext } from '../context/ContextAPI';



function Add() {

  const [show, setShow] = useState(false);

  const [projectDetails,setProjectDetails]=useState({title:"",languages:"",github:"",website:"",overview:"",projectImg:""})
  console.log(projectDetails);
  const [imgFileStatus,setImgFileStatus]=useState(false)
  const [preview,setPreview]=useState("https://cdn3.iconfinder.com/data/icons/photo-tools/65/upload-1024.png")

  const{setAddResponse}=useContext(addProjectResponseContext)

  useEffect(() => {
    if(projectDetails.projectImg.type=="image/png" || projectDetails.projectImg.type=="image/jpg" || projectDetails.projectImg.type=="image/jpeg"){
      setImgFileStatus(true)
      setPreview(URL.createObjectURL(projectDetails.projectImg))
    }else{
      setPreview("https://cdn3.iconfinder.com/data/icons/photo-tools/65/upload-1024.png")
      setImgFileStatus(false)
      setProjectDetails({...projectDetails,projectImg:""})
    }
  }, [projectDetails.projectImg])
  

  const handleClose = () =>{ 
    setProjectDetails({title:"",languages:"",github:"",website:"",overview:"",projectImg:""})
    setShow(false);
  }
  const handleShow = () => setShow(true);

  const handleUpload=async()=>{
    const {title,languages,github,website,overview,projectImg}=projectDetails
    if(title&& languages&& github&& website&& overview&& projectImg){

      // reqbody
      const reqBody=new FormData()
      reqBody.append("title",title)
      reqBody.append("languages",languages)
      reqBody.append("github",github)
      reqBody.append("website",website)
      reqBody.append("overview",overview)
      reqBody.append("projectImg",projectImg)

      // reqHeader
      const token=sessionStorage.getItem("token")
      if(token){
        const reqHeader={
          "content-type":"multipart/form-data",
          "authorization":`Bearer ${token}`
        }
    
        try{
          const result= await addProjectAPI(reqBody,reqHeader)
          console.log(result);
          if(result.status==200){
            toast.success("project added successfully")
            setAddResponse(result)
            handleClose()
          }else{
            if(result.status==406){
              toast.error(result.response.data)
            }
          }
          
          

        }catch(err){
          console.log(err);
          

        }
      }

    }else{
      toast.warning("please enter the feild completely")
    }
  }
  return (


    <>

      <div>
        <button onClick={handleShow} className='btn btn-info'>+New Project</button>

        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Project Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col lg={4} >
                <label > 
                   <img src={preview} alt="" style={{ width: "100%" }} />
                  <input onChange={(e)=>setProjectDetails({...projectDetails,projectImg:e.target.files[0]})} type="file" style={{ display: 'none' }} /></label>
                
                { ! imgFileStatus &&
                  <h6>* Upload image <br /> (jpg/jpeg/png) files only</h6>
                  
                  }

              </Col>
              <Col lg={8}>
                <input onChange={(e)=>setProjectDetails({...projectDetails,title:e.target.value})} className='form-control mt-1' type="text" placeholder='Project Title' />
                <input onChange={(e)=>setProjectDetails({...projectDetails,languages:e.target.value})} className='form-control mt-2' type="text" name="" id="" placeholder='Languages Used' />
                <input onChange={(e)=>setProjectDetails({...projectDetails,github:e.target.value})} className='form-control mt-2' type="text" name="" id="" placeholder='Github Link' />
                <input onChange={(e)=>setProjectDetails({...projectDetails,website:e.target.value})} className='form-control mt-2' type="text" name="" id="" placeholder='Website Link' />

              </Col>

            </Row>
            <textarea onChange={(e)=>setProjectDetails({...projectDetails,overview:e.target.value})} className='form-control' cols={60} name="" id="" placeholder='Project Overview'></textarea>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button onClick={handleUpload} variant="primary">Upload</Button>
          </Modal.Footer>
        </Modal>
      </div>

    </>
  )
}

export default Add