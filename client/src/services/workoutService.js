import apiFetch from "./api";


export const getMyWorkoutPlan = async () => {

  return await apiFetch("/workoutplans/me");

};



export const getWorkoutPlans = async () => {

  return await apiFetch("/workoutplans");

};



export const createWorkoutPlan = async(data)=>{

  return await apiFetch("/workoutplans",{

    method:"POST",

    body:JSON.stringify(data),

  });

};