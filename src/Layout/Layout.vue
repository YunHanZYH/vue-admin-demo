<template>
  <div class="layout-wrap">
    <!-- 左侧侧边栏 -->
    <div class="aside">
      <div class="title">后台菜单</div>
      <div class="menu-item">
        <router-link to="/home/welcome">欢迎页</router-link>
      </div>
      <div class="menu-item">
        <router-link to="/home/userlist">用户管理</router-link>
      </div>
      <div class="menu-item">
        <button @click="logout">退出登录</button>
      </div>
    </div>
    <!-- 右侧内容区域 -->
    <div class="main">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
const logout = () => {
  router.push("/login");
};
</script>

<style scoped>
.layout-wrap {
  display: flex;
  height: 100vh;
}
.aside {
  width: 240px;
  background-color: #2f3542;
  padding-top: 30px;
}
.title {
  color: #b4b4b4;
  text-align: center;
  font-size: 20px;
  margin-bottom: 30px;
}
.menu-item {
  text-align: center;
  margin: 16px 0;
}
.menu-item a {
  color: #fff;
  font-size: 18px;
  text-decoration: none;
}
.main {
  flex: 1;
  padding: 30px;
  overflow: auto;
}
</style>
