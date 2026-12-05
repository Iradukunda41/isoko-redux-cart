import axios from "axios"
// The api instance is created using axios, with a base URL set to "https://dummyjson.com". This instance can be used throughout the application to make HTTP requests to the specified API endpoint.
export const api = axios.create({
  baseURL: "https://dummyjson.com",
})