import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Modal, Form, message, Pagination } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request from '../utils/request';

const ProjectInfo = () => {
  const [data, setData] = useState({
    projectId: null,
    projectName: null,
    ifUpdate: 0,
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
    request.get('project/selectProject', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        projectId: data.projectId,
        projectName: data.projectName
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
      projectId: null,
      projectName: null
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
      ifUpdate: 1,
      formVisible: true,
      form: JSON.parse(JSON.stringify(row))
    }));
    form.setFieldsValue(row);
  };

  const add = () => {
    form.validateFields().then(values => {
      request.post('/project/addInfo', values).then(res => {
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
      request.put('/project/updateInfo', values).then(res => {
        if (res.code === '200') {
          message.success('修改成功');
          setData(prev => ({
            ...prev,
            formVisible: false,
            ifUpdate: 0
          }));
          load();
        } else {
          message.error(res.msg);
        }
      });
    });
  };

  const save = () => {
    data.ifUpdate === 1 ? update() : add();
    setData(prev => ({
      ...prev,
      ifUpdate: 0
    }));
  };

  const del = (projectId) => {
    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/project/deleteInfo/' + projectId).then(res => {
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
        request.delete('/project/deleteBatch', { data: data.rows }).then(res => {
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

  const columns = [
    { title: '项目号', dataIndex: 'projectId', key: 'projectId' },
    { title: '项目名称', dataIndex: 'projectName', key: 'projectName' },
    { title: '项目来源', dataIndex: 'projectSource', key: 'projectSource' },
    { title: '项目类型', dataIndex: 'projectType', key: 'projectType' },
    { title: '总经费', dataIndex: 'cost', key: 'cost' },
    { title: '开始年份', dataIndex: 'startDate', key: 'startDate' },
    { title: '结束年份', dataIndex: 'endDate', key: 'endDate' },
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
            onClick={() => del(record.projectId)} 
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
            placeholder="请输入项目号"
            prefix={<SearchOutlined />}
            value={data.projectId}
            onChange={e => setData(prev => ({ ...prev, projectId: e.target.value }))}
            onPressEnter={load}
          />
          <Input
            allowClear
            style={{ width: 260 }}
            placeholder="请输入项目名称"
            prefix={<SearchOutlined />}
            value={data.projectName}
            onChange={e => setData(prev => ({ ...prev, projectName: e.target.value }))}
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
          rowKey="projectId"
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
        title="项目信息"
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
            name="projectId"
            label="项目号"
            rules={[{ required: true, message: '请填写项目号' }]}
          >
            <Input placeholder="请输入项目号" />
          </Form.Item>
          <Form.Item
            name="projectName"
            label="项目名称"
            rules={[{ required: true, message: '请填写项目名称' }]}
          >
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item
            name="projectSource"
            label="项目来源"
            rules={[{ required: true, message: '请填写项目来源' }]}
          >
            <Input placeholder="请输入项目来源" />
          </Form.Item>
          <Form.Item
            name="projectType"
            label="项目类型"
            rules={[{ required: true, message: '请填写项目类型' }]}
          >
            <Input placeholder="请输入项目类型" />
          </Form.Item>
          <Form.Item
            name="cost"
            label="总经费"
            rules={[{ required: true, message: '请填写总经费' }]}
          >
            <Input placeholder="请输入总经费" />
          </Form.Item>
          <Form.Item
            name="startDate"
            label="开始年份"
            rules={[{ required: true, message: '请填写开始年份' }]}
          >
            <Input placeholder="请输入开始年份" />
          </Form.Item>
          <Form.Item
            name="endDate"
            label="结束年份"
            rules={[{ required: true, message: '请填写结束年份' }]}
          >
            <Input placeholder="请输入结束年份" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProjectInfo;