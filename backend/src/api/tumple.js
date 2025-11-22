// import axios from "axios";

// const API = "http://localhost:5000/api/tasks";

// // optional if you add basic auth later
// const auth = {
//   username: "admin",
//   password: "password123",
// };

// export const getTasks = async () => {
//   const res = await axios.get(API, { auth });
//   return res.data;
// };

// export const createTask = async (task) => {
//   const res = await axios.post(API, task, { auth });
//   return res.data;
// };

// export const updateTask = async (id, task) => {
//   const res = await axios.put(`${API}/${id}`, task, { auth });
//   return res.data;
// };

// export const deleteTask = async (id) => {
//   const res = await axios.delete(`${API}/${id}`, { auth });
//   return res.data;
// };


// import axios from "axios";

// const API = "http://localhost:5000/api/tasks";

// export const getTasks = () => axios.get(API).then(res => res.data);
// export const createTask = (task) => axios.post(API, task).then(res => res.data);
// export const deleteTask = (id) => axios.delete(`${API}/${id}`).then(res => res.data);
// export const updateTask = (id, task) => axios.put(`${API}/${id}`, task).then(res => res.data);
