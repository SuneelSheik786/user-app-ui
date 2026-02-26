// src/api/users.js
import axiosClient from "./axiosClient";

export const getUsers = () => axiosClient.get("/users");
export const addUser = (user) => axiosClient.post("/users", user);