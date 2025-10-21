import commonAPI from  './commonApi';
import SERVER_URL from './serverUrl';


// register

export const registerAPI=async(reqBody)=>{
  return await  commonAPI('POST',`${SERVER_URL}/register`,reqBody)
}

// login

export const loginAPI=async(reqBody)=>{
  return await  commonAPI('POST',`${SERVER_URL}/login`,reqBody)
}

// add project

export const addProjectAPI=async(reqBody,reqHeader)=>{
  return await commonAPI('POST',`${SERVER_URL}/add-project`,reqBody,reqHeader)
}

// get project

export const getHomeProjectAPI=async()=>{
  return await commonAPI('GET',`${SERVER_URL}/get-home-project`,{})
}
// get all project

export const getAllProjectAPI=async(searchProject,reqHeader)=>{
  return await commonAPI('GET',`${SERVER_URL}/get-all-project?search=${searchProject}`,{},reqHeader)
}

// get user project


export const getUserProjectAPI=async(reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/get-user-projects`,{},reqHeader)
 }
// edit project
 export const EditProjectAPI=async(pid,reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/edit-project/${pid}`,reqBody,reqHeader)
 }

//  delete project

export const deleteProjectAPI=async(pid,reqHeader)=>{
  return await commonAPI('DELETE',`${SERVER_URL}/delete-project/${pid}`,{},reqHeader)
}

// edit profile

 export const EditProfileAPI=async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/edit-profile`,reqBody,reqHeader)
 }