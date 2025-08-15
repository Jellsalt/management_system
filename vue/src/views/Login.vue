<template>
  <div class="bg">
    <div style="width: 350px; background-color: white; opacity: 0.9; border-radius: 5px; box-shadow: 0 0  10px rgba(0,0,0,0.1); padding: 40px 20px">
      <el-form ref="formRef" :model="data.form" :rules="data.rules">
        <div style="margin-bottom: 40px; text-align: center; font-weight: bold; font-size: 24px">欢 迎 登 录</div>
        <el-form-item prop="username">
          <el-input size="large" v-model="data.form.username" autocomplete="off" prefix-icon="User" placeholder="请输入账号"/>
        </el-form-item>
        <el-form-item prop="password">
          <el-input size="large" show-password v-model="data.form.password" autocomplete="off" prefix-icon="Lock" placeholder="请输入密码"/>
        </el-form-item>
        <el-form-item prop="role">
          <el-select size="large" style="width: 100%" v-model="data.form.role">
            <el-option label="管理员" value="admin"></el-option>
            <el-option label="教师" value="teacher"></el-option>
          </el-select>
        </el-form-item>
        <div style="margin-bottom: 20px">
          <el-button style="width: 100%" size="large" type="primary" @click="login">登 录</el-button>
        </div>
        <div style="text-align: right">
          还没有账号？请<a style="color: #5C7AAC" href="/register">注册</a>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import request from "@/utils/request.js";
import {ElMessage} from "element-plus";
import router from "@/router/index.js";

const formRef = ref()

const data = reactive({
  form: { role: 'teacher'},
  rules: {
    username: [
      { required: true, message: '请输入账号', trigger: 'blur' }
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' }
    ],
  }
})

const login = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return;

    try {

      const loginRes = await request.post('/login', data.form);
      if (loginRes.code !== '200') {
        ElMessage.error(loginRes.msg);
        return;
      }

      localStorage.setItem("lab3_user", JSON.stringify(loginRes.data || {}));
      ElMessage.success('登录成功');

      const teacherRes = await request.get('teacher/selectId', {
        params: { username: loginRes.data.username } // 使用响应数据，非data.user
      });

      if (teacherRes.code === '200') {
        localStorage.setItem("teacher", JSON.stringify(teacherRes.data || {}));
      } else {
        ElMessage.error(teacherRes.msg);
      }

      router.push('/');
    } catch (err) {
      ElMessage.error(`请求失败: ${err.message}`);
    }
  });
};
</script>


<style>
.bg {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background-image: url("@/assets/imgs/login.png");
  background-size: cover;
}
</style>