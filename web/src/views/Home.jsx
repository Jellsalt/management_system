import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Space, Avatar } from 'antd';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const { Title, Paragraph } = Typography;

// 模拟数据
const courseTypeData = [
  { name: '必修课', value: 65 },
  { name: '选修课', value: 42 },
  { name: '实践课', value: 21 },
];

const projectData = [
  { name: '计算机学院', projects: 45 },
  { name: '软件学院', projects: 38 },
  { name: '数据学院', projects: 32 },
  { name: '人工智能学院', projects: 28 },
  { name: '网络学院', projects: 22 },
];

const paperTrendData = [
  { month: '1月', papers: 12 },
  { month: '2月', papers: 15 },
  { month: '3月', papers: 18 },
  { month: '4月', papers: 22 },
  { month: '5月', papers: 28 },
  { month: '6月', papers: 35 },
];

// 颜色配置
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28DF2'];

const Home = () => {
  const [userInfo, setUserInfo] = useState({ name: '管理员', role: '系统管理员' });
  const [activeTab, setActiveTab] = useState('overview');

  // 模拟获取用户信息
  useEffect(() => {
    const info = localStorage.getItem('lab3_user');
    if (info) {
      try {
        const parsedInfo = JSON.parse(info);
        setUserInfo({
          name: parsedInfo.name || '管理员',
          role: parsedInfo.role || '系统管理员'
        });
      } catch (e) {
        console.error('解析用户信息失败:', e);
      }
    }
  }, []);

  // ECharts 配置
  const pieOption = {
    title: {
      text: '课程类型分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '课程数量',
        type: 'pie',
        radius: '60%',
        data: courseTypeData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        itemStyle: {
          color: function(params) {
            return COLORS[params.dataIndex];
          }
        }
      }
    ]
  };

  const barOption = {
    title: {
      text: '各学院项目数',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: projectData.map(item => item.name)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '项目数量',
        type: 'bar',
        data: projectData.map(item => item.projects),
        itemStyle: {
          color: function(params) {
            return COLORS[params.dataIndex % COLORS.length];
          }
        }
      }
    ]
  };

  const lineOption = {
    title: {
      text: '论文发表趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: paperTrendData.map(item => item.month)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '论文数量',
        type: 'line',
        stack: '总量',
        data: paperTrendData.map(item => item.papers),
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 136, 254, 0.5)' },
            { offset: 1, color: 'rgba(0, 136, 254, 0.1)' }
          ])
        },
        lineStyle: {
          width: 3,
          color: '#0088FE'
        },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  return (
    <div style={{ padding: '24px', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      {/* 页面头部 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <Title level={2} style={{ marginBottom: 0 }}>教师教学科研管理系统</Title>
          <Paragraph type="secondary">欢迎使用教师教学科研管理系统</Paragraph>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Space>{
            userInfo.name && (
              <Avatar style={{ backgroundColor: '#1890ff' }}>{userInfo.name.charAt(0)}</Avatar>
            )
          }</Space>
          <div style={{ marginLeft: '10px' }}>
            <div style={{ fontWeight: 'bold' }}>{userInfo.name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{userInfo.role}</div>
          </div>
        </div>
      </div>

      {/* 统计卡片区域 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={8}>
          <Card bordered={false} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: '#999', marginBottom: 0 }}>课程总数</p>
                <h3 style={{ fontSize: '24px', marginBottom: 0 }}>128</h3>
              </div>
              <div className="stat-icon" style={{ backgroundColor: 'rgba(0, 196, 159, 0.1)', padding: '10px', borderRadius: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M128 128H896V224H128V128Z" fill="#00C49F"/>
                  <path d="M128 320H896V416H128V320Z" fill="#00C49F"/>
                  <path d="M128 512H896V608H128V512Z" fill="#00C49F"/>
                  <path d="M128 704H768V800H128V704Z" fill="#00C49F"/>
                </svg>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card bordered={false} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: '#999', marginBottom: 0 }}>项目总数</p>
                <h3 style={{ fontSize: '24px', marginBottom: 0 }}>165</h3>
              </div>
              <div className="stat-icon" style={{ backgroundColor: 'rgba(0, 136, 254, 0.1)', padding: '10px', borderRadius: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M512 85.3333C472.171 85.3333 433.067 95.9281 400 115.477C366.933 135.026 344 162.988 334.667 197.333L128 213.333V320C128 355.304 148.696 384 176 384H277.333C272.465 426.584 286.392 470.074 316.495 502.737C346.599 535.4 392.379 554.081 629.333 554.667V661.333C629.333 696.637 649.945 725.333 682.667 725.333H896V618.667C896 578.838 885.405 540.055 865.856 507.333C846.308 474.611 818.345 452 784 442.667L768 128H512ZM384 256H170.667L341.333 240C354.871 204.796 378.326 176 408 160L384 256Z" fill="#0088FE"/>
                  <path d="M682.667 725.333H896V832C896 867.304 875.304 896 848 896H682.667C647.363 896 618.667 875.304 618.667 840V725.333H682.667Z" fill="#FFBB28"/>
                </svg>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={24} md={8}>
          <Card bordered={false} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: '#999', marginBottom: 0 }}>论文总数</p>
                <h3 style={{ fontSize: '24px', marginBottom: 0 }}>130</h3>
              </div>
              <div className="stat-icon" style={{ backgroundColor: 'rgba(162, 141, 242, 0.1)', padding: '10px', borderRadius: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M426.667 170.667H640V320H426.667V170.667ZM426.667 384H794.667V533.333H426.667V384ZM426.667 597.333H794.667V746.667H426.667V597.333ZM170.667 170.667V810.667C170.667 838.36 192.274 859.972 219.972 859.972H277.333V976H384V859.972H512V976H618.667V859.972H675.972C703.664 859.972 725.274 838.36 725.274 810.667V746.667H794.667V810.667C794.667 871.915 746.582 919.999 685.333 919.999H219.972C158.721 919.999 110.667 871.915 110.667 810.667V170.667H170.667Z" fill="#A28DF2"/>
                </svg>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 图表区域 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="课程类型分布" bordered={false} style={{ height: '100%' }}>
            <ReactECharts option={pieOption} style={{ height: '400px' }} />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="各学院项目数" bordered={false} style={{ height: '100%' }}>
            <ReactECharts option={barOption} style={{ height: '400px' }} />
          </Card>
        </Col>
        <Col xs={24}>
          <Card title="论文发表趋势" bordered={false}>
            <ReactECharts option={lineOption} style={{ height: '400px' }} />
          </Card>
        </Col>
      </Row>

      {/* 底部信息 */}
      <div style={{ marginTop: '32px', textAlign: 'center', color: '#999', fontSize: '14px' }}>
        <p>© 2023 课程项目论文管理系统 - 数据可视化平台</p>
      </div>
    </div>
  );
};

export default Home