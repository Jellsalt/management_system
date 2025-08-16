import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, message, Pagination } from 'antd';
import { SearchOutlined, CalendarOutlined, UploadOutlined } from '@ant-design/icons';
import request from '../utils/request';

const Statistics = () => {
  const [data, setData] = useState({
    teacherId: null,
    startYear: null,
    endYear: null,
    pageNum: 1,
    pageSize: 5,
    total: 0,
    loading: false,
    tableDataEssay: [],
    tableDataProject: [],
    tableDataCourse: [],
    rows: []
  });

  const load = async () => {
    try {
      setData(prev => ({ ...prev, loading: true }));

      // 定义公共请求配置
      const commonParams = {
        pageNum: data.pageNum,
        pageSize: data.pageSize,
        teacherId: data.teacherId,
        startYear: data.startYear,
        endYear: data.endYear
      };

      // 并行发送所有请求
      const [essayRes, projectRes, courseRes] = await Promise.all([
        request.get('essay/selectPage', {
          params: { ...commonParams, essayId: null }
        }),
        request.get('project/selectPage', {
          params: { ...commonParams, projectId: null }
        }),
        request.get('course/selectPage', {
          params: { ...commonParams, courseId: null }
        })
      ]);

      // 统一处理响应
      handleResponse('essay', essayRes, 'tableDataEssay');
      handleResponse('project', projectRes, 'tableDataProject');
      handleResponse('course', courseRes, 'tableDataCourse');

    } catch (error) {
      message.error(`数据加载失败: ${error.message}`);
    } finally {
      setData(prev => ({ ...prev, loading: false }));
    }
  };

  // 公共响应处理函数
  const handleResponse = (moduleName, res, dataKey) => {
    if (res.code === '200') {
      setData(prev => ({
        ...prev,
        [dataKey]: res.data.list,
        total: res.data.total
      }));
      console.log(`${moduleName}数据加载成功`);
    } else {
      message.error(`${moduleName}数据加载失败: ${res.msg}`);
      throw new Error(res.msg);
    }
  };

  const resetTeacherId = () => {
    setData(prev => ({ ...prev, teacherId: null }), () => load());
  };

  const resetStartYear = () => {
    setData(prev => ({ ...prev, startYear: null }), () => load());
  };

  const resetEndYear = () => {
    setData(prev => ({ ...prev, endYear: null }), () => load());
  };

  const reset = () => {
    setData(prev => ({
      ...prev,
      teacherId: null,
      startYear: null,
      endYear: null
    }), () => load());
  };

  const exportData = () => {
    const params = new URLSearchParams({
      teacherId: data.teacherId || '',
      startYear: data.startYear || '',
      endYear: data.endYear || ''
    });
    
    const url = `http://localhost:9999/export?${params.toString()}`;
    window.open(url);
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

  // 学期选项
  const semesterOptions = [
    { value: '1', label: '春季学期' },
    { value: '2', label: '夏季学期' },
    { value: '3', label: '秋季学期' }
  ];

  // 论文表格列定义
  const essayColumns = [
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
        <Button 
          type="danger" 
          icon={<UploadOutlined />} 
          size="small"
          circle
        />
      ),
    },
  ];

  // 项目表格列定义
  const projectColumns = [
    { title: '项目号', dataIndex: 'projectId', key: 'projectId' },
    { title: '项目名称', dataIndex: 'projectName', key: 'projectName' },
    { title: '项目来源', dataIndex: 'projectSource', key: 'projectSource' },
    { title: '项目类型', dataIndex: 'projectType', key: 'projectType' },
    { title: '总经费', dataIndex: 'cost', key: 'cost' },
    { title: '开始年份', dataIndex: 'startDate', key: 'startDate' },
    { title: '结束年份', dataIndex: 'endDate', key: 'endDate' },
    { title: '排名', dataIndex: 'rank', key: 'rank' },
    { title: '承担经费', dataIndex: 'subCost', key: 'subCost' },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Button 
          type="danger" 
          icon={<UploadOutlined />} 
          size="small"
          circle
        />
      ),
    },
  ];

  // 课程表格列定义
  const courseColumns = [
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
        <Button 
          type="danger" 
          icon={<UploadOutlined />} 
          size="small"
          circle
        />
      ),
    },
  ];

  useEffect(() => {
    load();
  }, [data.pageNum, data.pageSize]);

  return (
    <div style={{ padding: '16px' }}>
      {/* 搜索区域 */}
      <Card style={{ marginBottom: '8px', paddingLeft: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Input
            style={{ flex: '0 0 260px' }}
            allowClear
            placeholder="请输入教师工号"
            prefix={<SearchOutlined />}
            value={data.teacherId}
            onChange={e => setData(prev => ({ ...prev, teacherId: e.target.value }))}
            onPressEnter={load}
          />
          <Input
            style={{ flex: '0 0 100px' }}
            allowClear
            placeholder="开始年份"
            prefix={<CalendarOutlined />}
            value={data.startYear}
            onChange={e => setData(prev => ({ ...prev, startYear: e.target.value }))}
            onPressEnter={load}
          />
          <Input
            style={{ flex: '0 0 100px' }}
            allowClear
            placeholder="结束年份"
            prefix={<CalendarOutlined />}
            value={data.endYear}
            onChange={e => setData(prev => ({ ...prev, endYear: e.target.value }))}
            onPressEnter={load}
          />
          <Button style={{ marginLeft: '20px' }} type="primary" onClick={load}>
            查 询
          </Button>
          <Button type="default" onClick={reset}>
            重 置
          </Button>
          <Button type="danger" icon={<UploadOutlined />} circle onClick={exportData} />
        </div>
                </Card>

      {/* 论文表格 */}
      <Card style={{ marginBottom: '8px' }}>
        <div style={{ marginBottom: '16px', fontWeight: 'bold' }}>发表论文</div>
        <Table
          rowSelection={{
            onChange: handleSelectionChange,
          }}
          columns={essayColumns}
          dataSource={data.tableDataEssay}
          rowKey="essayId"
          pagination={false}
          size="middle"
          loading={data.loading}
        />
                </Card>

      {/* 项目表格 */}
      <Card style={{ marginBottom: '8px' }}>
        <div style={{ marginBottom: '16px', fontWeight: 'bold' }}>承担项目</div>
        <Table
          rowSelection={{
            onChange: handleSelectionChange,
          }}
          columns={projectColumns}
          dataSource={data.tableDataProject}
          rowKey="projectId"
          pagination={false}
          size="middle"
          loading={data.loading}
        />
            </Card>

      {/* 课程表格 */}
      <Card style={{ marginBottom: '8px' }}>
        <div style={{ marginBottom: '16px', fontWeight: 'bold' }}>主讲课程</div>
        <Table
          rowSelection={{
            onChange: handleSelectionChange,
          }}
          columns={courseColumns}
          dataSource={data.tableDataCourse}
          rowKey="courseId"
          pagination={false}
          size="middle"
          loading={data.loading}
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
    </div>
  );
};

export default Statistics;