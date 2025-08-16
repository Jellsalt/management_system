import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Modal, Form, message, Pagination, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import request from '../utils/request';

const { Option } = Select;

const Teacher = () => {
  const [data, setData] = useState({
    username: null,
    pageNum: 1,
    pageSize: 5,
    total: 0,
    tableData: [],
    formVisible: false,
    form: {},
    rows: []
  });

  const [form] = Form.useForm();

  const load = () => {
    request.get('teacher/selectPage', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        username: data.username
      }
    }).then(res => {
      if (res.code === '200') {
        setData(prev => ({
          ...prev,
          tableData: res.data.list,
          total: res.data.total
        }));
      } else {
        message.error(res.msg);
      }
    });
  };

  const reset = () => {
    setData(prev => ({
      ...prev,
      username: null
    }), () => load());
  };

  const handleAdd = () => {
    setData(prev => ({
      ...prev,
      formVisible: true,
      form: {}
    }));
    form.resetFields();
  };

  const handleEdit = (row) => {
    setData(prev => ({
      ...prev,
      formVisible: true,
      form: JSON.parse(JSON.stringify(row))
    }));
    form.setFieldsValue(row);
  };

  const add = () => {
    form.validateFields().then(values => {
      // 直接发送TeacherInfo格式的数据
      const addData = {
        teacherId: values.teacherId,
        teacherName: values.teacherName,
        gender: values.gender,
        jobTitle: values.jobTitle,
        phone: values.phone,
        email: values.email
      };
      request.post('/teacher/add', addData).then(res => {
        if (res.code === '200') {
          message.success('新增成功');
          setData(prev => ({
            ...prev,
            formVisible: false
          }));
          load();
        } else {
          message.error(res.msg);
        }
      });
    });
  };

  const update = () => {
    form.validateFields().then(values => {
      // 直接发送TeacherInfo格式的数据
      const updateData = {
        id: data.form.id,
        teacherId: values.teacherId,
        teacherName: values.teacherName,
        gender: values.gender,
        jobTitle: values.jobTitle,
        phone: values.phone,
        email: values.email
      };
      request.put('/teacher/update', updateData).then(res => {
        if (res.code === '200') {
          message.success('修改成功');
          setData(prev => ({
            ...prev,
            formVisible: false
          }));
          load();
        } else {
          message.error(res.msg);
        }
      });
    });
  };

  const save = () => {
    data.form.id ? update() : add();
  };

  const del = (id) => {
    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/teacher/delete/' + id).then(res => {
          if (res.code === '200') {
            message.success('删除成功');
            load();
          } else {
            message.error(res.msg);
          }
        });
      }
    });
  };

  const deleteBatch = () => {
    if (data.rows.length === 0) {
      message.warning('请选择数据');
      return;
    }

    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/teacher/deleteBatch', { data: data.rows }).then(res => {
          if (res.code === '200') {
            message.success('批量删除成功');
            load();
          } else {
            message.error(res.msg);
          }
        });
      }
    });
  };

  const handleSelectionChange = (selectedRowKeys, selectedRows) => {
    setData(prev => ({
      ...prev,
      rows: selectedRows
    }));
  };

  const exportData = () => {
    // 批量导入功能 - 打开文件上传对话框
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls,.csv';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        
        request.post('/teacher/import', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }).then(res => {
          if (res.code === '200') {
            message.success('批量导入成功');
            load();
          } else {
            message.error(res.msg);
          }
        });
      }
    };
    input.click();
  };

  const downloadData = () => {
    // 批量导出功能
    const params = new URLSearchParams({
      pageNum: data.pageNum,
      pageSize: data.pageSize,
      username: data.username || ''
    });
    
    const url = `http://localhost:9999/teacher/export?${params.toString()}`;
    window.open(url);
  };

  // 性别选项
  const genderOptions = [
    { value: 1, label: '男' },
    { value: 0, label: '女' }
  ];

  // 职称选项
  const jobTitleOptions = [
    { value: 1, label: '教授' },
    { value: 2, label: '副教授' },
    { value: 3, label: '讲师' },
    { value: 4, label: '助教' }
  ];

  const columns = [
    { title: '工号', dataIndex: 'teacherId', key: 'teacherId' },
    { title: '姓名', dataIndex: 'teacherName', key: 'teacherName' },
    { 
      title: '性别', 
      dataIndex: 'gender', 
      key: 'gender',
      render: (gender) => gender === 1 ? '男' : '女'
    },
    { title: '职称', 
      dataIndex: 'jobTitle', 
      key: 'jobTitle',
      render: (jobTitle) => {
        const option = jobTitleOptions.find(opt => opt.value === jobTitle);
        return option ? option.label : jobTitle;
      } 
    },
    { title: '电话', dataIndex: 'phone', key: 'phone' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            size="small"
            circle
            onClick={() => handleEdit(record)} 
          />
          <Button 
            type="danger" 
            icon={<DeleteOutlined />} 
            size="small"
            circle
            onClick={() => del(record.id)} 
          />
        </Space>
      ),
    },
  ];

  useEffect(() => {
    load();
  }, [data.pageNum, data.pageSize]);

  return (
    <div style={{ padding: '16px' }}>
      {/* 搜索区域 */}
      <Card style={{ marginBottom: '8px' }}>
        <Space>
          <Input
            allowClear
            style={{ width: 260 }}
            placeholder="请输入账号查询"
            prefix={<SearchOutlined />}
            value={data.username}
            onChange={e => setData(prev => ({ ...prev, username: e.target.value }))}
            onPressEnter={load}
          />
          <Button type="primary" onClick={load}>查 询</Button>
          <Button type="default" onClick={reset}>重 置</Button>
        </Space>
      </Card>

      {/* 操作按钮区域 */}
      <Card style={{ marginBottom: '8px' }}>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增
          </Button>
          <Button type="danger" onClick={deleteBatch}>
            批量删除
          </Button>
          <Button type="success" icon={<UploadOutlined />} onClick={exportData}>
            批量导入
          </Button>
          <Button type="default" icon={<DownloadOutlined />} onClick={downloadData}>
            批量导出
          </Button>
        </Space>
      </Card>

      {/* 表格区域 */}
      <Card style={{ marginBottom: '8px' }}>
        <Table
          rowSelection={{
            onChange: handleSelectionChange,
          }}
          columns={columns}
          dataSource={data.tableData}
          rowKey="id"
          pagination={false}
          size="middle"
        />
      </Card>

      {/* 分页区域 */}
      <Card>
        <div style={{ textAlign: 'right' }}>
          <Pagination
            current={data.pageNum}
            pageSize={data.pageSize}
            total={data.total}
            showSizeChanger
            showQuickJumper
            showTotal={(total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`}
            pageSizeOptions={['5', '10', '20']}
            onChange={(page, pageSize) => {
              setData(prev => ({
                ...prev,
                pageNum: page,
                pageSize
              }));
            }}
            onShowSizeChange={(current, size) => {
              setData(prev => ({
                ...prev,
                pageNum: current,
                pageSize: size
              }));
            }}
          />
        </div>
      </Card>

      {/* 表单弹窗 */}
      <Modal
        title="老师信息"
        open={data.formVisible}
        onOk={save}
        onCancel={() => setData(prev => ({ ...prev, formVisible: false }))}
        destroyOnClose
        width="30%"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={data.form}
          style={{ padding: '20px 30px 10px 0' }}
        >
          <Form.Item
            name="teacherId"
            label="工号"
            rules={[{ required: true, message: '请填写工号' }]}
          >
            <Input placeholder="请输入工号" />
          </Form.Item>
          <Form.Item
            name="teacherName"
            label="姓名"
            rules={[{ required: true, message: '请填写姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="gender"
            label="性别"
            rules={[{ required: true, message: '请选择性别' }]}
          >
            <Select placeholder="请选择性别">
              {genderOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="jobTitle"
            label="职称"
            rules={[{ required: true, message: '请选择职称' }]}
          >
            <Select placeholder="请选择职称">
              {jobTitleOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="phone"
            label="电话"
            rules={[
              { required: true, message: '请填写电话' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码' }
            ]}
          >
            <Input placeholder="请输入电话" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请填写邮箱' },
              { type: 'email', message: '请输入正确的邮箱格式' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Teacher;

