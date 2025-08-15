<template>
  <div>
    <div class="card" style="margin-bottom: 5px; padding-left: 20px">
      <div style="display: flex; gap: 10px">
        <el-input
            style="flex: 0 0 260px"
            clearable
            @clear="resetTeacherId"
            v-model="data.teacherId"
            placeholder="请输入教师工号"
            :prefix-icon="Search"
        ></el-input>
        <el-input
            style="flex: 0 0 100px"
            clearable
            @clear="resetStartYear"
            v-model="data.startYear"
            placeholder="开始年份"
            :prefix-icon="Calendar"
        ></el-input>
        <el-input
            style="flex: 0 0 100px"
            clearable
            @clear="resetEndYear"
            v-model="data.endYear"
            placeholder="结束年份"
            :prefix-icon="Calendar"
        ></el-input>
          <el-button style="margin-Left: 20px" type="primary" @click="load">查 询</el-button>
          <el-button type="info" @click="reset">重 置</el-button>
          <el-button type="danger" icon="UploadFilled" circle @click="exportData"></el-button>
      </div>
    </div>
    <div class="card" style="margin-bottom: 5px">
      <span>发表论文</span>
      <el-table :data="data.tableDataEssay" style="width: 100%" @selection-change="handleSelectionChange"
                :header-cell-style="{ color: '#463a23', backgroundColor: '#eef3fd'}">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="essayId" label="论文序号" />
        <el-table-column prop="essayName" label="论文名称" />
        <el-table-column prop="essaySource" label="发表源" />
        <el-table-column prop="essayDate" label="发表年份" />
        <el-table-column prop="essayType" label="类型" />
        <el-table-column prop="essayLevel" label="级别" />
        <el-table-column prop="rank" label="排名" />
        <el-table-column prop="corresponding" label="通讯作者" />
        <el-table-column lable="操作" width="100">
          <template #default="scope">
            <el-button type="danger" icon="UploadFilled" circle @click="handleEdit(scope.row)"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="card" style="margin-bottom: 5px">
      承担项目
      <el-table :data="data.tableDataProject" style="width: 100%" @selection-change="handleSelectionChange"
                :header-cell-style="{ color: '#463a23', backgroundColor: '#eef3fd'}">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="projectId" label="项目号" />
        <el-table-column prop="projectName" label="项目名称" />
        <el-table-column prop="projectSource" label="项目来源" />
        <el-table-column prop="projectType" label="项目类型" />
        <el-table-column prop="cost" label="总经费" />
        <el-table-column prop="startDate" label="开始年份" />
        <el-table-column prop="endDate" label="结束年份" />
        <el-table-column prop="rank" label="排名" />
        <el-table-column prop="subCost" label="承担经费" />
        <el-table-column lable="操作" width="100">
          <template #default="scope">
            <el-button type="danger" icon="UploadFilled" circle @click="handleEdit(scope.row)"></el-button>
          </template>
        </el-table-column>
      </el-table>

    </div>
    <div class="card" style="margin-bottom: 5px">
      主讲课程
      <el-table :data="data.tableDataCourse" style="width: 100%" @selection-change="handleSelectionChange"
                :header-cell-style="{ color: '#463a23', backgroundColor: '#eef3fd'}">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="courseId" label="课程号" />
        <el-table-column prop="courseName" label="课程名称" />
        <el-table-column prop="creditHour" label="学时数" />
        <el-table-column prop="courseType" label="课程性质" />
        <el-table-column prop="year" label="年份" />
        <el-table-column prop="semester" label="学期" />
        <el-table-column prop="hour" label="承担学时" />
        <el-table-column lable="操作" width="100">
          <template #default="scope">
            <el-button type="danger" icon="UploadFilled" circle @click="handleEdit(scope.row)"></el-button>
          </template>
        </el-table-column>
      </el-table>

    </div>
    <div class="card">
      <el-pagination
          v-model:current-page="data.pageNum"
          v-model:page-size="data.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :page-sizes="[5, 10, 20]"
          :total="data.total"
          @current-change="load"
          @size-change="load"
      />
    </div>
  </div>
</template>

<script  setup>
import { reactive, ref } from "vue";
import {Search, Calendar} from "@element-plus/icons-vue";
import request from "@/utils/request.js";
import {ElMessage, ElMessageBox} from "element-plus";

const data = reactive({
  teacherId: null,
  startYear: null,
  endYear: null,
  pageNum: 1,
  pageSize: 5,
  total: 0,
  essayHeaders:["论文序号", "论文名称"],
  projectHeaders:["论文序号", "论文名称"],
  courseHeaders:["论文序号", "论文名称"],
  tableDataEssay:[],
  tableDataProject:[],
  tableDataCourse:[],
  rows: []
})

const load = async () => {
  try {
    // 统一加载状态
    data.loading = true;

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
    ElMessage.error(`数据加载失败: ${error.message}`);
  } finally {
    data.loading = false;
  }
};

// 公共响应处理函数
const handleResponse = (moduleName, res, dataKey) => {
  if (res.code === '200') {
    data[dataKey] = res.data.list;
    // 统一分页处理（假设分页器共用）
    data.total = res.data.total;
    // 可添加模块特定处理逻辑
    console.log(`${moduleName}数据加载成功`);
  } else {
    ElMessage.error(`${moduleName}数据加载失败: ${res.msg}`);
    throw new Error(res.msg); // 触发catch分支
  }
};
load()

const resetTeacherId = () => {
  data.teacherId = null
  load()
}

const resetStartYear = () => {
  data.startYear = null
  load()
}

const resetEndYear = () => {
  data.endYear = null
  load()
}

const reset = () => {
  data.teacherId = null
  data.startYear = null
  data.endYear = null
  load()
}

const exportData = () => {
  let url = `http://localhost:9999/export?teacherId=${data.teacherId === null ? '' : data.teacherId}&startYear=${data.startYear === null ? '' : data.startYear}&endYear=${data.endYear === null ? '' : data.endYear}`
  window.open(url)
}
</script>
