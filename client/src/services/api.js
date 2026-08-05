const API_URL = "https://gym-membership-management-system-fm82.onrender.com/";


const apiFetch = async (url, options = {}) => {

  const token = localStorage.getItem("token");


  const response = await fetch(`${API_URL}${url}`, {

    ...options,

    headers: {
      "Content-Type": "application/json",

      ...(token && {
        Authorization: `Bearer ${token}`,
      }),

      ...options.headers,
    },

  });


  const data = await response.json();


  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }


  return data;
};


export default apiFetch;