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

export const updateTrainer = async (id, data) => {

  return await apiFetch(`/trainers/${id}`, {

    method: "PATCH",

    body: JSON.stringify(data),

  });

};

export const deleteTrainer = async (id) => {

  return await apiFetch(`/trainers/${id}`, {

    method: "DELETE",

  });

};
