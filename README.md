# vue-admin-demo

Vue3 + Vite + Element Plus 后台管理系统

## 项目介绍

一个面向实习的前端后台管理Demo，实现用户管理整套CRUD业务，搭配后端Node+MySQL接口。
适合学习Vue3组合式API、Element Plus、axios请求封装、路由权限控制。

## 技术栈

- 前端：Vue3 + Vite + Element Plus
- 网络：Axios（请求封装）
- 路由：Vue Router
- 后端：Node.js + Express
- 数据库：MySQL

## 功能清单

- 登录页 + Token本地存储、路由守卫权限控制
- 用户管理：新增、编辑、删除（删除二次确认弹窗）
- 表单校验：用户名/昵称/手机号查重、格式校验
- 搜索防抖 + 分页组件
- 全局消息提示、提交Loading状态

## 项目截图

![登录页](./src/assets/login.png)
![用户列表](./src/assets/userlist.png)
![新增表单](./src/assets/add-form.png)

## 本地运行

```bash
# 安装依赖
npm install
# 启动前端
npm run dev
```
