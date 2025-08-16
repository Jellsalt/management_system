import React, { useState, useEffect } from 'react';
import { Layout, Menu, Breadcrumb, Dropdown, Avatar, Button, Badge, Tooltip, theme } from 'antd';
import { 
  HomeOutlined, 
  FileTextOutlined, 
  EditOutlined, 
  SearchOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import logImg from '../assets/imgs/logo192.png';
import userImg from '../assets/imgs/user.png';

const { Header, Sider, Content } = Layout;

const Manager = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('lab3_user') || '{}'));
  const [notifications, setNotifications] = useState(5);

  // 菜单项配置
  const menuItems = [
    {
      key: '/manager/home',
      icon: <HomeOutlined />,
      label: '首页',
    },
    {
      key: '1',
      icon: <FileTextOutlined />,
      label: '数据管理中心',
      children: [
        // 根据角色显示教师信息管理菜单
        ...(user.role === 'admin' ? [{
          key: '/manager/teacher',
          label: '教师信息管理',
        }] : []),
        {
          key: '/manager/essayInfo',
          label: '论文信息管理',
        },
        {
          key: '/manager/projectInfo',
          label: '项目信息管理',
        },
        {
          key: '/manager/courseInfo',
          label: '课程信息管理',
        },
      ],
    },
    {
      key: '2',
      icon: <EditOutlined />,
      label: '科研教学登记',
      children: [
        {
          key: '/manager/essay',
          label: '论文发表管理',
        },
        {
          key: '/manager/project',
          label: '项目承担管理',
        },
        {
          key: '/manager/course',
          label: '课程主讲管理',
        },
      ],
    },
    {
      key: '3',
      icon: <SearchOutlined />,
      label: '数据分析中心',
      children: [
        {
          key: '/manager/statistics',
          label: '综合数据查询',
        },
      ],
    },
  ];

  // 获取当前页面标题
  const getPageTitle = () => {
    const path = location.pathname;
    const menuMap = {
      '/manager/home': '首页',
      '/manager/teacher': '教师信息管理',
      '/manager/essayInfo': '论文信息管理',
      '/manager/projectInfo': '项目信息管理',
      '/manager/courseInfo': '课程信息管理',
      '/manager/essay': '论文发表管理',
      '/manager/project': '项目承担管理',
      '/manager/course': '课程主讲管理',
      '/manager/statistics': '综合数据查询',
    };
    return menuMap[path] || '当前页面';
  };

  // 菜单点击处理
  const handleMenuClick = ({ key }) => {
    if (key.startsWith('/')) {
      navigate(key);
    }
  };

  // 用户菜单项
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人资料',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '安全退出',
    },
  ];

  // 用户菜单点击处理
  const handleUserMenuClick = ({ key }) => {
    switch (key) {
      case 'logout':
        localStorage.removeItem('lab3_user');
        navigate('/login');
        break;
      case 'profile':
        // 处理个人信息
        break;
      case 'settings':
        // 处理系统设置
        break;
      default:
        break;
    }
  };

  // 权限验证
  useEffect(() => {
    if (!user?.id) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* 侧边菜单 */}
      <Sider 
        width={280} 
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{ 
          background: '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRight: '1px solid #e8e8e8',
          position: 'fixed',
          height: '100vh',
          zIndex: 100
        }}
        theme="light"
      >
        {/* Logo区域 */}
        <div style={{
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          padding: collapsed ? '0' : '0 24px',
          background: '#fff',
          color: '#333'
        }}>
          <img 
            src={logImg} 
            alt="系统LOGO" 
            style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              marginRight: collapsed ? '0' : '12px',
            }} 
          />
          {!collapsed && (
            <span style={{ 
              fontSize: '16px', 
              fontWeight: '600',
              whiteSpace: 'nowrap'
            }}>
              教师教学科研管理系统
            </span>
          )}
        </div>

        <Menu
          mode="inline"
          defaultSelectedKeys={[location.pathname]}
          defaultOpenKeys={['1', '2', '3']}
          style={{ 
            height: 'calc(100vh - 60px)', 
            borderRight: 0,
            background: '#fff',
            paddingTop: '16px'
          }}
          items={menuItems}
          onClick={handleMenuClick}
          theme="light"
        />
      </Sider>

      <Layout>
        {/* 头部区域 */}
        <Header 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '0 24px',
            background: '#fff',
            borderBottom: '1px solid #e8e8e8',
            height: '60px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            position: 'fixed',
            top: 0,
            right: 0,
            left: collapsed ? 80 : 280,
            zIndex: 100
          }}
        >
          {/* 左侧：折叠按钮和面包屑 */}
          <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 40,
                height: 40,
                marginRight: '16px',
                borderRadius: '6px',
                background: '#f5f5f5',
                color: '#666'
              }}
            />
            
            <Breadcrumb 
              separator="/" 
              style={{ flex: 1 }}
            >
              <Breadcrumb.Item>
                <span 
                  style={{ 
                    cursor: 'pointer', 
                    color: '#1890ff',
                    fontWeight: '500'
                  }}
                  onClick={() => navigate('/manager/home')}
                >
                  首页
                </span>
              </Breadcrumb.Item>
              <Breadcrumb.Item style={{ color: '#666' }}>
                {getPageTitle()}
              </Breadcrumb.Item>
            </Breadcrumb>
          </div>

          {/* 右侧：用户面板 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* 通知 */}
            <Tooltip title="消息通知">
              <Badge count={notifications} size="small">
                <Button
                  type="text"
                  icon={<BellOutlined />}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '6px',
                    background: '#f5f5f5',
                    color: '#666'
                  }}
                />
              </Badge>
            </Tooltip>

            {/* 用户信息 */}
            <Dropdown 
              menu={{ 
                items: userMenuItems, 
                onClick: handleUserMenuClick 
              }} 
              placement="bottomRight"
              trigger={['click']}
            >
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer', 
                padding: '6px 10px', 
                borderRadius: '6px',
                transition: 'all 0.3s',
                minWidth: '120px',
                '@media (max-width: 768px)': {
                  minWidth: 'auto',
                  padding: '4px 8px'
                }
              }}>
                <Avatar 
                  src={userImg} 
                  size={30} 
                  style={{ 
                    marginRight: '8px',
                    border: '2px solid #fff'
                  }} 
                />
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'flex-start',
                  overflow: 'hidden'
                }}>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: '500',
                    color: '#333',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '120px',
                    '@media (max-width: 768px)': {
                      maxWidth: '80px'
                    }
                  }}>
                    {user.name || '管理员'}
                  </span>
                </div>
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* 主内容区 */}
        <Content style={{ 
          padding: '24px', 
          background: '#fff',
          minHeight: 'calc(100vh - 92px)',
          overflowY: 'auto',
          borderRadius: '8px',
          margin: '88px 16px 16px',
          marginLeft: collapsed ? '96px' : '296px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default Manager;