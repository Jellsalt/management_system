import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Modal, Form, message, Pagination, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request from '../utils/request';

const { Option } = Select;

const Course = () => {
  const [data, setData] = useState({
    teacher: JSON.parse(localStorage.getItem('teacher') || "{}"),
    courseOptions: [],
    courseId: null,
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

  const getCourse = () => {
    request.get('course/selectCourse', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        courseId: data.courseId
      }
    }).then(res => {
      if (res.code === '200') {
        setData(prev => ({
          ...prev,
          courseOptions: res.data.list
        }));
      } else {
        message.error(res.msg);
      }
    });
  };

  const load = () => {
    request.get('course/selectPage', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        teacherId: data.teacher?.teacherId,
        courseId: data.courseId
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
      courseId: null
    }), () => load());
  };

  const handleAdd = () => {
    setData(prev => ({
      ...prev,
      formVisible: true,
      form: {}
    }));
    form.resetFields();
    getCourse(); // 获取课程信息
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
      request.post('/course/add', values, {
        params: {
          teacherId: data.teacher?.teacherId,
        }
      }).then(res => {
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
      request.put('/course/update', values, {
        params: {
          teacherId: data.teacher?.teacherId,
        }
      }).then(res => {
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

  const del = (tcId) => {
    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/course/delete/' + tcId).then(res => {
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

  // 学期选项
  const semesterOptions = [
    { value: '1', label: '春季学期' },
    { value: '2', label: '夏季学期' },
    { value: '3', label: '秋季学期' }
  ];

  const columns = [
    { title: '课程号', dataIndex: 'courseId', key: 'courseId' },
    { title: '课程名称', dataIndex: 'courseName', key: 'courseName' },
    { title: '学时数', dataIndex: 'creditHour', key: 'creditHour' },
    { title: '课程性质', dataIndex: 'courseType', key: 'courseType' },
    { title: '年份', dataIndex: 'year', key: 'year' },
    { 
      title: '学期', 
      dataIndex: 'semester', 
      key: 'semester',
      render: (semester) => {
        const option = semesterOptions.find(opt => opt.value === semester);
        return option ? option.label : semester;
      }
    },
    { title: '承担学时', dataIndex: 'hour', key: 'hour' },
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
            onClick={() => del(record.tcId)} 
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
          rowKey="tcId"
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
        title="主讲课程"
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
            label="课程名称"
            rules={[{ required: true, message: '请选择课程' }]}
          >
            <Select
              placeholder="请选择课程"
              showSearch
              allowClear
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {data.courseOptions.map(item => (
                <Option key={item.courseId} value={item.courseId}>
                  {item.courseName}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="year"
            label="年份"
            rules={[{ required: true, message: '请填写年份' }]}
          >
            <Input placeholder="请输入年份" />
          </Form.Item>
          <Form.Item
            name="semester"
            label="学期"
            rules={[{ required: true, message: '请选择学期' }]}
          >
            <Select placeholder="请选择学期">
              {semesterOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="hour"
            label="承担学时"
            rules={[{ required: true, message: '请填写承担学时' }]}
          >
            <Input placeholder="请输入承担学时" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Course;