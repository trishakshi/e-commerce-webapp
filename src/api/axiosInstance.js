import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true
})

axiosInstance.interceptors.response.use(
  response => response,
  async (error) => {
    const status = error?.response?.status;
    const msg = error?.response?.data?.message;

    if (status === 401 && msg === "Token expired") {
      toast.error("Session expired. Please login again.");
      store.dispatch(logoutHandler());
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;