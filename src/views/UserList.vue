<template>
  <div class="user-page">
    <h2 style="text-align: center; margin: 16px 0">用户管理列表</h2>
    <el-button type="primary" @click="openAddDialog">新增用户</el-button>
    <div style="margin: 12px 0">
      <el-input
        v-model="searchName"
        placeholder="输入用户名搜索"
        style="width: 260px; margin-right: 8px"
        @input="debounceSearch"
      />
      <el-button @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">清空</el-button>
    </div>
    <el-table :data="userList" border stripe v-loading="tableLoading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button size="small" @click="openEditDialog(scope.row)"
            >编辑</el-button
          >
          <el-button size="small" type="danger" @click="handleDel(scope.row.id)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 12px"
      v-model:current-page="page"
      :page-size="pageSize"
      :total="total"
      layout="total, prev, pager, next"
      @current-change="loadUser"
    />
    <!-- 新增、编辑共用弹窗 -->
    <el-dialog v-model="showDialog" title="用户信息">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="submitAdd" :loading="submitLoading"
          >确认提交</el-button
        >
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
//防抖函数
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

import { ref, onMounted, nextTick } from "vue";
import {
  getUserListApi,
  delUserApi,
  addUserApi,
  editUserApi,
} from "../api/index";

//变量全部放前面
const userList = ref([]);
const showDialog = ref(false);
const isEdit = ref(false);
const editId = ref(null);
const page = ref(1);
const pageSize = ref(5);
const total = ref(0);
const searchName = ref("");
const formRef = ref(null);
const tableLoading = ref(false);
const submitLoading = ref(false);

const form = ref({
  username: "",
  password: "",
  nickname: "",
  phone: "",
  email: "",
});

//校验规则
const rules = {
  username: [{ required: true, message: "用户名不能为空", trigger: "blur" }],
  password: [
    { required: true, message: "密码不能为空", trigger: "blur" },
    { min: 3, message: "密码至少3位", trigger: "blur" },
  ],
  nickname: [{ required: true, message: "昵称不能为空", trigger: "blur" }],
  phone: [{ required: true, message: "手机号不能为空", trigger: "blur" }],
  email: [
    { required: true, message: "邮箱不能为空", trigger: "blur" },
    { type: "email", message: "请输入合法邮箱", trigger: "blur" },
  ],
};

//打开新增弹窗
function openAddDialog() {
  isEdit.value = false;
  editId.value = null;
  form.value = {
    username: "",
    password: "",
    nickname: "",
    phone: "",
    email: "",
  };
  formRef.value?.resetFields();
  showDialog.value = true;
}

// ✅修复编辑回填：先弹窗DOM渲染完成nextTick再赋值，避免resetFields把回填清空
async function openEditDialog(row) {
  isEdit.value = true;
  editId.value = row.id;
  formRef.value?.resetFields();
  showDialog.value = true;
  //等待弹窗DOM渲染完成再回填数据
  await nextTick();
  form.value.username = row.username;
  form.value.nickname = row.nickname;
  form.value.phone = row.phone;
  form.value.email = row.email;
  form.value.password = "";
}

//加载列表
async function loadUser() {
  tableLoading.value = true;
  try {
    const res = await getUserListApi({
      page: page.value,
      pageSize: pageSize.value,
      username: searchName.value,
    });
    if (res.data.code === 200) {
      userList.value = res.data.data.list;
      total.value = res.data.data.total;
    }
  } catch (err) {
    ElMessage.error("获取列表失败");
  } finally {
    tableLoading.value = false;
  }
}

function handleSearch() {
  page.value = 1;
  loadUser();
}

const debounceSearch = debounce(() => {
  page.value = 1;
  loadUser();
}, 300);

function handleReset() {
  searchName.value = "";
  page.value = 1;
  loadUser();
}

//提交表单
async function submitAdd() {
  if (!formRef.value) return;
  try {
    await formRef.value.validate();
  } catch (err) {
    console.log("表单校验不通过：", err);
    return;
  }
  submitLoading.value = true;
  try {
    let res;
    if (isEdit.value) {
      res = await editUserApi({
        id: editId.value,
        username: form.value.username,
        password: form.value.password,
        nickname: form.value.nickname,
        phone: form.value.phone,
        email: form.value.email,
      });
    } else {
      res = await addUserApi(form.value);
    }
    if (res.data.code === 200) {
      showDialog.value = false;
      ElMessage.success(res.data.msg);
      loadUser();
    } else {
      // 直接弹出后端返回的精准文字，不再笼统新增失败
      ElMessage.error(res.data.msg);
    }
  } catch (e) {
    ElMessage.error("网络请求异常");
    console.error("提交报错：", e);
  } finally {
    submitLoading.value = false;
  }
}

//删除，捕获cancel异常，控制台不抛错
async function handleDel(id) {
  if (!confirm("确定删除这条用户吗？")) return;
  try {
    const res = await delUserApi({ id });
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg);
      loadUser();
    } else {
      ElMessage.error(res.data.msg);
    }
  } catch (e) {
    ElMessage.error("请求出错");
    console.error("删除异常：", e);
  }
}

onMounted(() => {
  loadUser();
});
</script>

<style scoped>
.user-page {
  padding: 20px;
}
</style>
