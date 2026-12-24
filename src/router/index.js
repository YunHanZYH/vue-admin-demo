import { createRouter, createWebHashHistory } from "vue-router";
const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/Login.vue"),
  },
  {
    path: "/home",
    component: () => import("../Layout/Layout.vue"),
    redirect: "/home/welcome",
    children: [
      {
        path: "welcome",
        name: "Welcome",
        component: () => import("../views/Welcome.vue"),
      },
      {
        path: "userlist",
        name: "UserList",
        component: () => import("../views/UserList.vue"),
      },
    ],
  },
  //404路由，放在最后！匹配不到所有路由才命中
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("../views/NotFound.vue"),
  },
];
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
//全局前置守卫改造
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  //去登录页：放行
  if (to.path === "/login") {
    next();
  } else {
    //去其他页面。判断有没有token
    if (token) {
      next();
    } else {
      alert("请先登录");
      next("/login");
    }
  }
});
export default router;
