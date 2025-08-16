import React from 'react';
import { Button, Result, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import { HomeOutlined, ReloadOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#f5f5f5',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        padding: '60px 40px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        border: '1px solid #e8e8e8',
        textAlign: 'center',
        maxWidth: '500px',
        width: '90vw'
      }}>
        <Result
          status="404"
          title={
            <span style={{
              fontSize: '120px',
              fontWeight: 'bold',
              color: '#1890ff',
              display: 'block',
              marginBottom: '20px'
            }}>
              404
            </span>
          }
          subTitle={
            <div>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#333',
                margin: '0 0 16px 0'
              }}>
                页面未找到
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#666',
                margin: '0 0 32px 0',
                lineHeight: '1.6'
              }}>
                抱歉，您访问的页面不存在或已被移除。<br />
                请检查URL是否正确，或返回首页继续浏览。
              </p>
            </div>
          }
          extra={
            <Space size="large">
              <Button
                type="primary"
                size="large"
                icon={<HomeOutlined />}
                onClick={() => navigate('/')}
                style={{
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
                返回首页
              </Button>
              <Button
                size="large"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #1890ff',
                  color: '#1890ff',
                  fontSize: '16px',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
              >
                返回上页
              </Button>
              <Button
                size="large"
                icon={<ReloadOutlined />}
                onClick={() => window.location.reload()}
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9',
                  color: '#666',
                  fontSize: '16px',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
              >
                刷新页面
              </Button>
            </Space>
          }
        />

        <div style={{
          marginTop: '40px',
          padding: '20px',
          background: '#f0f8ff',
          borderRadius: '8px',
          border: '1px solid #bae7ff'
        }}>
          <div style={{ fontSize: '14px', color: '#1890ff', marginBottom: '8px' }}>
            💡 温馨提示
          </div>
          <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.5' }}>
            如果您认为这是一个错误，请联系系统管理员<br />
            或发送邮件至 support@research-system.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;