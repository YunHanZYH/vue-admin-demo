<template>
  <div class="login">
    <div style="margin: 8px 0">
      <input v-model="form.username" placeholder="请输入用户名" />
    </div>
    <div style="margin: 8px 0">
      <input v-model="form.password" placeholder="请输入密码" />
    </div>
    <button @click="handleLogin">登录</button>
    <p style="color: red">{{ errMsg }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
const router = useRouter();

const form = ref({
  username: "",
  password: "",
});
const errMsg = ref("");

// 登录函数
const handleLogin = async () => {
  console.log("登录按钮被点击了", form.value);
  errMsg.value = "";
  if (!form.value.username) {
    errMsg.value = "请输入用户名";
    return;
  }
  if (!form.value.password) {
    errMsg.value = "请输入密码";
    return;
  }
  try {
    const res = await axios.post("/api/user/login", form.value);
    console.log("后端返回结果：", res.data);
    if (res.data.code === 200) {
      localStorage.setItem("token", res.data.token);
      router.push("/home/welcome");
    } else {
      errMsg.value = res.data.msg;
    }
  } catch (err) {
    console.error(err);
    errMsg.value = "请求失败！检查后端服务有没有启动";
  }
};
</script>

<style scoped>
.login {
  width: 300px;
  margin: 50px auto;
}
input {
  width: 100%;
  padding: 6px;
  margin: 4px 0;
}
button {
  width: 100%;
  padding: 8px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
