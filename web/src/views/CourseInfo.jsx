import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Modal, Form, message, Pagination, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request from '../utils/request';

const { Option } = Select;

const CourseInfo = () => {
  const [data, setData] = useState({
    courseId: null,
    courseName: null,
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

  // 课程性质选项
  const courseTypeOptions = [
    { value: 1, label: '本科生课程' },
    { value: 2, label: '研究生课程' }
  ];

  const load = () => {
    request.get('course/selectCourse', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        courseId: data.courseId,
        courseName: data.courseName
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
      courseId: null,
      courseName: null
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
      request.post('/course/addInfo', values).then(res => {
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
      request.put('/course/updateInfo', values).then(res => {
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

  const del = (courseId) => {
    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/course/deleteInfo/' + courseId).then(res => {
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
        request.delete('/course/deleteBatch', { data: data.rows }).then(res => {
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
    { title: '课程号', dataIndex: 'courseId', key: 'courseId' },
    { title: '课程名称', dataIndex: 'courseName', key: 'courseName' },
    { title: '学时数', dataIndex: 'creditHour', key: 'creditHour' },
    { 
      title: '课程性质', 
      dataIndex: 'courseType', 
      key: 'courseType',
      render: (courseType) => {
        const option = courseTypeOptions.find(opt => opt.value === courseType);
        return option ? option.label : courseType;
      } 
    },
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
            onClick={() => del(record.courseId)} 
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
            placeholder="请输入课程号"
            prefix={<SearchOutlined />}
            value={data.courseId}
            onChange={e => setData(prev => ({ ...prev, courseId: e.target.value }))}
            onPressEnter={load}
          />
          <Input
            allowClear
            style={{ width: 260 }}
            placeholder="请输入课程名称"
            prefix={<SearchOutlined />}
            value={data.courseName}
            onChange={e => setData(prev => ({ ...prev, courseName: e.target.value }))}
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
          rowKey="courseId"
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
        title="课程信息"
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
            name="courseId"
            label="课程号"
            rules={[{ required: true, message: '请填写课程号' }]}
          >
            <Input placeholder="请输入课程号" />
          </Form.Item>
          <Form.Item
            name="courseName"
            label="课程名称"
            rules={[{ required: true, message: '请填写课程名称' }]}
          >
            <Input placeholder="请输入课程名称" />
          </Form.Item>
          <Form.Item
            name="creditHour"
            label="学时数"
            rules={[{ required: true, message: '请填写学时数' }]}
          >
            <Input placeholder="请输入学时数" />
          </Form.Item>
          <Form.Item
            name="courseType"
            label="课程性质"
            rules={[{ required: true, message: '请选择课程性质' }]}
          >
            <Select placeholder="请选择课程性质">
              {courseTypeOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CourseInfo;