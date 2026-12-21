import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
// 新增：导入路由
import router from "./router";

const app = createApp(App);
// 新增：注册路由
app.use(router);
app.mount("#app");
