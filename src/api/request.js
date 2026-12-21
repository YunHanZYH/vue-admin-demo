import axios from "axios";

const service = axios.create({
  baseURL: "http://localhost:3000", // 你的后端地址
  timeout: 10000,
});

// 请求拦截器
service.interceptors.request.use((config) => {
  return config;
});
// 响应拦截器
service.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    return Promise.reject(err);
  },
);

export default service;
