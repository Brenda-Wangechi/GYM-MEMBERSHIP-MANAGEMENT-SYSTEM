import apiFetch from "./api";


export const getMyMembership = async () => {

  return await apiFetch("/memberships/me");

};



export const getMemberships = async () => {

  return await apiFetch("/memberships");

};



export const createMembership = async (data) => {

  return await apiFetch("/memberships", {

    method:"POST",

    body:JSON.stringify(data),

  });

};