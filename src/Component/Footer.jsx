import React from 'react'
import { Link } from 'react-router-dom'


function Footer() {
  return (
    <>
       
      <div className='row shadow p-5'>
        <div className='col-lg-4 ps-5'>
          <div className='d-flex text-light'>
            <i class="fa-brands fa-docker text-success fs-3"></i>
            <h3 className='ps-2 text-success' style={{fontFamily:'Dancing Script'}}>Media Player</h3>
          </div>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto, praesentium iure. Vero doloremque quaerat molestiae odio,
             beatae voluptas enim illum non, tempora quidem officia dicta nihil accusantium delectus sequi quis.</p>
        </div>
        <div className='col-lg-2 ps-5'>
          <h4 className='text-success'>Links</h4>
          <Link className='text-decoration-none text-info d-block' to={'/'}>Landing</Link>
           <Link className='text-decoration-none text-info d-block' to={'/dashbord'}>Dashbord</Link>
            <Link className='text-decoration-none text-info d-block' to={'/project'}>Project</Link>

        </div>
        <div className='col-lg-2'>
          <h4 className='text-success'>Guides</h4>
          <Link className='text-decoration-none text-info d-block' to={'/'}>React</Link>
           <Link className='text-decoration-none text-info d-block' to={'/home'}>React Bootstrap</Link>
            <Link className='text-decoration-none text-info d-block' to={'/history'}>React-Router</Link>
        </div>
        <div className='col-lg-4'>
          <h4 className='text-success'>Contact Us</h4>
          <div className='mt-4'>
            <input className='py-1' type="text"placeholder='enter email' style={{width:'300px',borderRadius:'10px',}} />
           <button className='btn btn-info ms-2'> <i class="fa-solid fa-arrow-right"></i></button>
          </div>
          <div className='fs-2  d-flex'>
          <div className='text-success ps-2'>
              <i class="fa-brands fa-github"></i>
          </div>
          <div  className='text-success ps-2'>
            <i class="fa-brands fa-linkedin"></i>
         </div>
           <div  className='text-success ps-2'>
            <i class="fa-brands fa-facebook"></i>
           </div>
         <div  className='text-success ps-2'>
           <i class="fa-brands fa-twitter"></i>
         </div>
          <div  className='text-success ps-2'>
            <i class="fa-brands fa-instagram"></i>
          </div>
         <div  className='text-success ps-2'>
           <i class="fa-solid fa-phone"></i>
         </div>
          </div>
        </div>
      </div><br />
    
    </>
  )
}

export default Footer
