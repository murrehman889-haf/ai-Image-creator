import axios from "axios";
const api = axios.create({
  baseURL: "/app"
});
export default api;