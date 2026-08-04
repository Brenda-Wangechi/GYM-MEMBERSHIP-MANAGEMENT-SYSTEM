import apiFetch from "./api";


export const getExercises = async()=>{

  return await apiFetch("/exercises");

};



export const createExercise = async(data)=>{

  return await apiFetch("/exercises",{

    method:"POST",

    body:JSON.stringify(data),

  });

};