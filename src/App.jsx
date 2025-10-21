import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Landing from './Pages/Landing'
import Dashbord from './Pages/Dashbord'
import Auth from './Pages/Auth'
import Project from './Pages/Project'
import Pnf from './Component/Pnf'
import Header from './Component/Header'
import Footer from './Component/Footer'
import View from './Component/View'
import  {ToastContainer}  from 'react-toastify'
import { useContext } from 'react'
import { tokenAuthenticationContext } from './context/ContextAPI'




function App() {

   const {isAuthorized}=useContext(tokenAuthenticationContext)


  return (
    <>
  <ToastContainer position="top-right" autoClose={5000} theme="colored"/>

    <Header/>
    <Routes>
      <Route path={'/'} element={<Landing/>}/>
       <Route path={'/dashbord'} element={isAuthorized?<Dashbord/>:<Navigate to={'/login'}/>}/>
        <Route path={'/login'} element={<Auth/>}/>
         <Route path={'/register'} element={<Auth insideRegister={true}/>}/>
         <Route path={'/project'} element={isAuthorized?<Project/>:<Navigate to={'/login'}/>}/>
          <Route path={'/*'} element={<Pnf/>}/>
    </Routes>
   <Footer/>
    </>
  )
}

export default App
