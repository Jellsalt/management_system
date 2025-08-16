import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, message, Divider } from 'antd';
import {
  UserOutlined, 
  LockOutlined, 
  SafetyCertificateOutlined,
  RocketOutlined,
  BulbOutlined,
  TrophyOutlined
} from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import request from '../utils/request';

const { Option } = Select;

const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await request.post('/register', values);
      if (res.code === '200') {
        message.success('注册成功！欢迎加入智能科研管理系统');
        navigate('/login');
      } else {
        message.error(res.msg);
      }
    } catch (err) {
      message.error(`注册失败: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: <RocketOutlined />, title: 'AI智能分析', desc: '基于机器学习的科研数据智能分析' },
    { icon: <BulbOutlined />, title: '实时监控', desc: '科研项目进度实时监控与预警' },
    { icon: <TrophyOutlined />, title: '绩效评估', desc: '多维度科研绩效智能评估体系' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      background: `linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.9) 100%))`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    }}>
      <div style={{
        display: 'flex',
        width: '800px',
        maxWidth: '90vw',
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        border: '1px solid #e8e8e8',
        overflow: 'hidden'
      }}>
        {/* 左侧信息区域 */}
        <div style={{
          flex: 1,
          padding: '40px',
          background: '#1890ff',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ marginBottom: '40px' }}>
              <h1 style={{ 
                fontSize: '28px', 
                fontWeight: '700', 
                margin: '0 0 16px 0',
                color: 'white'
              }}>
                教师教学科研管理系统
              </h1>
              <p style={{ 
                fontSize: '16px', 
                opacity: 0.9, 
                lineHeight: '1.6',
                margin: 0
              }}>
                基于人工智能技术的现代化科研管理平台，为学术研究提供全方位智能支持
              </p>
            </div>

            <div style={{ marginBottom: '40px' }}>
              {features.map((feature, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '24px',
                  padding: '16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    marginRight: '16px'
                  }}>
                    {feature.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                      {feature.title}
                    </div>
                    <div style={{ fontSize: '14px', opacity: 0.8 }}>
                      {feature.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            padding: '16px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '8px' }}>
              当前时间
            </div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>
              {currentTime.toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </div>
          </div>
        </div>

        {/* 右侧注册表单 */}
        <div style={{
          flex: 1,
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#1890ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              color: 'white',
              margin: '0 auto 16px auto',
              boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)'
            }}>
              <SafetyCertificateOutlined />
            </div>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: '600', 
              margin: '0 0 8px 0',
              color: '#333'
            }}>
              创建账号
            </h2>
            <p style={{ 
              fontSize: '14px', 
              color: '#666', 
              margin: 0
            }}>
              请输入您的账号信息完成注册
            </p>
          </div>

          <Form
            form={form}
            onFinish={onFinish}
            size="large"
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: '请输入账号' }
              ]}
            >
              <Input
                prefix={<UserOutlined style={{ color: '#1890ff' }} />}
                placeholder="请输入账号"
                autoComplete="off"
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9',
                  transition: 'all 0.3s'
                }}
              />
            </Form.Item>
            
            <Form.Item
              name="password"
              rules={[
                { required: true, message: '请输入密码' }
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#1890ff' }} />}
                placeholder="请输入密码"
                autoComplete="off"
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9',
                  transition: 'all 0.3s'
                }}
              />
            </Form.Item>
            
            <Form.Item
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: '请确认密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次输入的密码不一致！'));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#1890ff' }} />}
                placeholder="请确认密码"
                autoComplete="off"
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9',
                  transition: 'all 0.3s'
                }}
              />
            </Form.Item>
            
            <Form.Item name="role">
              <Select
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9'
                }}
                initialValue="teacher"
              >
                <Option value="admin">管理员</Option>
                <Option value="teacher">教师</Option>
              </Select>
            </Form.Item>
            
            <Form.Item style={{ marginBottom: '24px' }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                style={{
                  width: '100%',
                  height: '44px',
                  borderRadius: '8px',
                  background: '#1890ff',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)',
                  transition: 'all 0.3s'
                }}
              >
                {loading ? '注册中...' : '立即注册'}
              </Button>
            </Form.Item>
          </Form>

          <Divider style={{ margin: '24px 0' }}>
            <span style={{ color: '#999', fontSize: '14px' }}>已有账号？</span>
          </Divider>

          <div style={{ textAlign: 'center' }}>
            <Link 
              to="/login" 
              style={{ 
                color: '#1890ff',
                fontSize: '16px',
                fontWeight: '500',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                background: '#f0f8ff',
                transition: 'all 0.3s'
              }}
            >
              立即登录
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;