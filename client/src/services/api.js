const API_URL = "http://127.0.0.1:5000";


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