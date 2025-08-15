import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/manager/home' },
    { path: '/manager', component: () => import('../views/Manager.vue'),
     children: [
       {path: 'home', meta: { name: '主页' }, component: () => import('../views/Home.vue'),},
       {path: 'admin', meta: { name: '管理员信息'}, component: () => import('../views/Admin.vue'),},
       {path: 'teacher', meta: { name: '老师信息'}, component: () => import('../views/Teacher.vue'),},
       {path: 'essay', meta: { name: '发表论文'}, component: () => import('../views/essay.vue'),},
       {path: 'project', meta: { name: '承担项目'}, component: () => import('../views/project.vue'),},
       {path: 'course', meta: { name: '主讲课程'}, component: () => import('../views/course.vue'),},
       {path: 'courseInfo', meta: { name: '课程信息'}, component: () => import('../views/CourseInfo.vue'),},
       {path: 'projectInfo', meta: { name: '项目信息'}, component: () => import('../views/ProjectInfo.vue'),},
       {path: 'essayInfo', meta: { name: '论文信息'}, component: () => import('../views/EssayInfo.vue'),},
       {path: 'statistics', meta: { name: '查询统计'}, component: () => import('../views/Statistics.vue'),},
     ]
    },
    { path: '/login', component: import('../views/Login.vue'),},
    { path: '/register', component: import('../views/Register.vue'),},
    { path: '/notFound', component: import('../views/404.vue'),},
    { path: '/:pathMatch(.*)', redirect:'/notFound'},
  ],
})

export default router
