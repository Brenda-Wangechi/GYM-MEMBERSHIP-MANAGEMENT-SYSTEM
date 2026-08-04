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

export const updateExercise = async (id, data) => {

  return await apiFetch(`/exercises/${id}`, {

    method: "PATCH",

    body: JSON.stringify(data),

  });

};

export const deleteExercise = async (id) => {

  return await apiFetch(`/exercises/${id}`, {

    method: "DELETE",

  });

};
