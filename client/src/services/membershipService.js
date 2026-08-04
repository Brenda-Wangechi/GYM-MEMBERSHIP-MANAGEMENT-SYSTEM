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

export const updateMembership = async (id, data) => {

  return await apiFetch(`/memberships/${id}`, {

    method: "PATCH",

    body: JSON.stringify(data),

  });

};

export const deleteMembership = async (id) => {

  return await apiFetch(`/memberships/${id}`, {

    method: "DELETE",

  });

};
