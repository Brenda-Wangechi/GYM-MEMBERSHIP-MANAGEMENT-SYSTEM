import apiFetch from "./api";


export const getTrainers = async()=>{

  return await apiFetch("/trainers");

};



export const createTrainer = async(data)=>{

  return await apiFetch("/trainers",{

    method:"POST",

    body:JSON.stringify(data),

  });

};