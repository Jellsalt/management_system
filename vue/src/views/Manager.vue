<template>
  <el-container class="layout-container">
    <!-- 头部区域 -->
    <el-header height="60px" class="header">
      <div class="logo-container">
        <img class="logo" src="@/assets/imgs/log.png" alt="系统LOGO">
        <span class="title">教师教学科研登记系统</span>
      </div>

      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/manager/home' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>{{ route.meta.name || '当前页面' }}</el-breadcrumb-item>
      </el-breadcrumb>

      <!-- 用户面板 -->
      <div class="user-panel">
        <el-dropdown>
          <div class="user-info">
            <img class="avatar" src="@/assets/imgs/user.png" alt="用户头像">
            <span class="name">{{ user.name }}</span>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="showProfile">个人信息</el-dropdown-item>
              <el-dropdown-item @click="showPasswordDialog">修改密码</el-dropdown-item>
              <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-header>

    <el-container>
      <!-- 侧边菜单 -->
      <el-aside width="240px" class="aside">
        <el-menu
            router
            style="background-color: #d5e8fb"
            :default-active="activeMenu"
            :default-openeds="['1', '2', '3']"
            :collapse="isCollapsed"
            @select="handleMenuSelect"
        >
          <el-menu-item index="/manager/home">
            <el-icon><House /></el-icon>
            <template #title>首页</template>
          </el-menu-item>

          <el-sub-menu index="1">
            <template #title>
              <el-icon><Files /></el-icon>
              <span>信息管理</span>
            </template>
            <div style="background-color: #d5e8fb">
              <el-menu-item  index="/manager/teacher">教师信息</el-menu-item>
              <el-menu-item index="/manager/essayInfo">论文信息</el-menu-item>
              <el-menu-item index="/manager/projectInfo">项目信息</el-menu-item>
              <el-menu-item index="/manager/courseInfo">课程信息</el-menu-item>
            </div>
          </el-sub-menu>

          <el-sub-menu index="2">
            <template #title>
              <el-icon><EditPen /></el-icon>
              <span>教学科研登记</span>
            </template>
            <div style="background-color: #d5e8fb">
              <el-menu-item index="/manager/essay">发表论文</el-menu-item>
              <el-menu-item index="/manager/project">承担项目</el-menu-item>
              <el-menu-item index="/manager/course">主讲课程</el-menu-item>
            </div>
          </el-sub-menu>

          <el-sub-menu index="3">
            <template #title>
              <el-icon><Search /></el-icon>
              <span>查询统计</span>
            </template>
            <div style="background-color: #d5e8fb">
              <el-menu-item index="/manager/statistics">综合查询</el-menu-item>
            </div>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <keep-alive :include="['TeacherList', 'EssayList', 'ProjectList']">
            <component
                :is="Component"
                :key="route.fullPath"
            />
          </keep-alive>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  House,
  Files,
  EditPen,
  Search,
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 用户信息
const user = ref(JSON.parse(localStorage.getItem('lab3_user') || '{}'))
const isCollapsed = ref(false)

// 计算激活菜单
const activeMenu = computed(() => {
  return route.matched[1]?.path || route.path
})

// 菜单点击处理
const handleMenuSelect = (index) => {
  // 可添加菜单点击日志等处理
}

// 退出登录
const logout = () => {
  localStorage.removeItem('lab3_user')
  router.replace('/login')
}

// 权限验证
onMounted(() => {
  if (!user.value?.id) {
    router.replace('/login')
  }
})
</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
  background: #f0f2f5;

  .header {
    display: flex;
    align-items: center;
    padding: 0 20px;
    background: linear-gradient(145deg, #d6ecff 0%, #dfecf8 100%);
    border-bottom: 1px solid #d9e7ff;

    .logo-container {
      display: flex;
      align-items: center;
      width: 240px;

      .logo {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        margin-right: 10px;
      }

      .title {
        font-size: 16px;
        font-weight: 600;
        color: #2c3e50;
      }
    }

    .breadcrumb {
      margin-left: 30px;
      flex: 1;
    }

    .user-panel {
      .user-info {
        display: flex;
        align-items: center;
        cursor: pointer;
        padding: 5px 10px;
        border-radius: 4px;
        transition: all 0.3s;

        &:hover {
          background: rgba(255,255,255,0.2);
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          margin-right: 8px;
        }

        .name {
          font-size: 14px;
          color: #2c3e50;
        }
      }
    }
  }

  .aside {
    background: #c6e0fa;
    box-shadow: 2px 0 8px rgba(0,0,0,0.05);
    transition: width 0.3s;

    .el-menu {
      border-right: none;
      background: #fafbfc;
    }
  }

  .main-content {
    padding: 20px;
    background: #e8f3ff;
    min-height: calc(100vh - 60px);
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(0,0,0,0.12);
      border-radius: 3px;
    }
  }
}

// 响应式处理
@media (max-width: 992px) {
  .header {
    .logo-container {
      width: auto !important;
      .title {
        display: none;
      }
    }
    .breadcrumb {
      display: none !important;
    }
  }

  .aside {
    width: 60px !important;

    .el-sub-menu__title span,
    .el-menu-item span {
      display: none;
    }

    .el-icon {
      margin-right: 0;
    }
  }
}

// 菜单样式覆盖
.el-menu {
  --el-menu-active-color: #409EFF;
  --el-menu-hover-bg-color: #e8f4ff;

  .el-menu-item {
    height: 48px;
    line-height: 48px;
    margin: 4px 0;

    &.is-active {
      background: #e8f4ff;
      font-weight: 500;
    }
  }

  .el-sub-menu__title {
    height: 52px;
    line-height: 52px;
  }
}
</style>