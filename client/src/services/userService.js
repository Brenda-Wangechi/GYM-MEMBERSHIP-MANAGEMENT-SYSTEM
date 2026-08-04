import apiFetch from "./api";


export const getMyProfile = async () => {

  return await apiFetch("/users/me");

};



export const updateProfile = async (data) => {

  return await apiFetch("/users/me", {

    method:"PATCH",

    body: JSON.stringify(data),

  });

};



export const getUsers = async () => {

  return await apiFetch("/users");

};