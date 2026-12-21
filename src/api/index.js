import axios from "axios";
import request from "./request";

//获取单条帖子（之前保留）
export function getPost(id) {
  return axios({
    url: "/post/${id}",
    method: "get",
  });
}
//新增：获取用户列表
export const getUsers = () => {
  return axios({
    url: "/api/user/list",
    method: "get",
  });
};
// 删除用户接口
export const delUserApi = (data) => {
  return request({
    url: "/api/user/del",
    method: "delete",
    data: data,
  });
};
//编辑用户
export function editUserApi(data) {
  return axios({
    url: "/api/user/edit",
    method: "put",
    data: data,
  });
}
// 新增用户
export function addUserApi(data) {
  return axios({
    url: "/api/user/add",
    method: "post",
    data: data,
  });
}
//新增帖子（之前保留）
export function addPost(data) {
  return axios({
    url: "/posts",
    method: "post",
    data: data,
  });
}
//分页获取用户列表
export function getUserListApi(params) {
  return axios.get("/api/user/list", { params });
}
