<template>
  <div class="welcome-card">
    <div class="content">
      <h3 class="title">欢迎使用教学科研系统</h3>
      <p class="greeting">尊敬的老师，祝您工作顺利！</p>
      <div class="divider"></div>
      <p class="tip">系统为您提供以下功能支持：</p>
      <ul class="feature-list">
        <li>发表论文</li>
        <li>查询承担项目</li>
        <li>查询主讲课程</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.welcome-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f4f9;
  margin: 16px;
}

.title {
  color: #2c3e50;
  font-size: 1.4rem;
  margin: 0 0 12px 0;
  font-weight: 600;
}

.greeting {
  color: #4a6572;
  font-size: 1rem;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.divider {
  height: 1px;
  background: #e0e6ed;
  margin: 20px 0;
}

.tip {
  color: #6b7c93;
  font-size: 0.9rem;
  margin: 0 0 12px 0;
}

.feature-list {
  padding-left: 24px;
  margin: 0;
  color: #4a6572;
}

.feature-list li {
  margin-bottom: 8px;
  position: relative;
  line-height: 1.6;
}

.feature-list li::before {
  content: "•";
  color: #88d688;
  font-size: 1.2rem;
  position: absolute;
  left: -16px;
  top: 1px;
}

@media (max-width: 768px) {
  .welcome-card {
    margin: 12px;
    padding: 20px;
  }

  .title {
    font-size: 1.2rem;
  }
}
</style>