import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Modal, Form, message, Pagination, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request from '../utils/request';

const { Option } = Select;

const Essay = () => {
  const [data, setData] = useState({
    teacher: JSON.parse(localStorage.getItem('teacher') || "{}"),
    essayId: null,
    essayName: null,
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
    request.get('essay/selectPage', {
      params: {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        teacherId: data.teacher?.teacherId,
        essayId: data.essayId,
        essayName: data.essayName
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
      essayId: null,
      essayName: null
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
      request.post('/essay/add', values, {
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
      request.put('/essay/update', values, {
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

  const del = (teId) => {
    Modal.confirm({
      title: '删除确认',
      content: '删除后无法恢复，您确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        request.delete('/essay/delete/' + teId, {
          params: {
            teacherId: data.teacher?.teacherId,
          }
        }).then(res => {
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
        request.delete('/essay/deleteBatch', { data: data.rows }).then(res => {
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

  // 论文类型选项
  const essayTypeOptions = [
    { value: '1', label: 'full paper' },
    { value: '2', label: 'short paper' },
    { value: '3', label: 'poster paper' },
    { value: '4', label: 'demo paper' }
  ];

  // 论文级别选项
  const essayLevelOptions = [
    { value: '1', label: 'CCF-A' },
    { value: '2', label: 'CCF-B' },
    { value: '3', label: 'CCF-C' },
    { value: '4', label: '中文CCF-A' },
    { value: '5', label: '中文CCF-B' },
    { value: '6', label: '无级别' }
  ];

  // 通讯作者选项
  const correspondingOptions = [
    { value: '1', label: '是' },
    { value: '0', label: '否' }
  ];

  const columns = [
    { title: '论文序号', dataIndex: 'essayId', key: 'essayId' },
    { title: '论文名称', dataIndex: 'essayName', key: 'essayName' },
    { title: '发表源', dataIndex: 'essaySource', key: 'essaySource' },
    { title: '发表年份', dataIndex: 'essayDate', key: 'essayDate' },
    { 
      title: '类型', 
      dataIndex: 'essayType', 
      key: 'essayType',
      render: (essayType) => {
        const option = essayTypeOptions.find(opt => opt.value === essayType);
        return option ? option.label : essayType;
      }
    },
    { 
      title: '级别', 
      dataIndex: 'essayLevel', 
      key: 'essayLevel',
      render: (essayLevel) => {
        const option = essayLevelOptions.find(opt => opt.value === essayLevel);
        return option ? option.label : essayLevel;
      }
    },
    { title: '排名', dataIndex: 'rank', key: 'rank' },
    { 
      title: '通讯作者', 
      dataIndex: 'corresponding', 
      key: 'corresponding',
      render: (corresponding) => {
        const option = correspondingOptions.find(opt => opt.value === corresponding);
        return option ? option.label : corresponding;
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
            onClick={() => del(record.teId)} 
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
            placeholder="请输入论文序号"
            prefix={<SearchOutlined />}
            value={data.essayId}
            onChange={e => setData(prev => ({ ...prev, essayId: e.target.value }))}
            onPressEnter={load}
          />
          <Input
            allowClear
            style={{ width: 260 }}
            placeholder="请输入论文名称"
            prefix={<SearchOutlined />}
            value={data.essayName}
            onChange={e => setData(prev => ({ ...prev, essayName: e.target.value }))}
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
          rowKey="teId"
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
        title="发表论文"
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
            name="essayId"
            label="论文序号"
            rules={[{ required: true, message: '请填写论文序号' }]}
          >
            <Input placeholder="请输入论文序号" />
          </Form.Item>
          <Form.Item
            name="essayName"
            label="论文名称"
            rules={[{ required: true, message: '请填写论文名称' }]}
          >
            <Input placeholder="请输入论文名称" />
          </Form.Item>
          <Form.Item
            name="essaySource"
            label="发表源"
            rules={[{ required: true, message: '请填写发表源' }]}
          >
            <Input placeholder="请输入发表源" />
          </Form.Item>
          <Form.Item
            name="essayDate"
            label="发表年份"
            rules={[{ required: true, message: '请填写发表年份' }]}
          >
            <Input placeholder="请输入发表年份" />
          </Form.Item>
          <Form.Item
            name="essayType"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select placeholder="请选择类型">
              {essayTypeOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="essayLevel"
            label="级别"
            rules={[{ required: true, message: '请选择级别' }]}
          >
            <Select placeholder="请选择级别">
              {essayLevelOptions.map(option => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="rank"
            label="排名"
            rules={[{ required: true, message: '请填写排名' }]}
          >
            <Input placeholder="请输入排名" />
          </Form.Item>
          <Form.Item
            name="corresponding"
            label="是否是通讯作者"
            rules={[{ required: true, message: '请选择是否是通讯作者' }]}
          >
            <Select placeholder="请选择是否是通讯作者">
              {correspondingOptions.map(option => (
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

export default Essay;