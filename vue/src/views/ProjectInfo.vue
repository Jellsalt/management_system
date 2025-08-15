<template>
  <div>
    <div class="card" style="margin-bottom: 5px">
      <el-input clearable @clear="load" style="width: 260px; margin-right: 5px" v-model="data.projectId" placeholder="请输入项目号" :prefix-icon="Search"></el-input>
      <el-input clearable @clear="load" style="width: 260px; margin-right: 5px" v-model="data.projectName" placeholder="请输入项目名称" :prefix-icon="Search"></el-input>
      <el-button type="primary" @click="load">查 询</el-button>
      <el-button type="info" @click="reset">重 置</el-button>
    </div>
    <div class="card" style="margin-bottom: 5px">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="danger" @click="deleteBatch">批量删除</el-button>
    </div>
    <div class="card" style="margin-bottom: 5px">
      <el-table :data="data.tableData" style="width: 100%" @selection-change="handleSelectionChange"
                :header-cell-style="{ color: '#463a23', backgroundColor: '#eef3fd'}">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="projectId" label="项目号" />
        <el-table-column prop="projectName" label="项目名称" />
        <el-table-column prop="projectSource" label="项目来源" />
        <el-table-column prop="projectType" label="项目类型" />
        <el-table-column prop="cost" label="总经费" />
        <el-table-column prop="startDate" label="开始年份" />
        <el-table-column prop="endDate" label="结束年份" />
        <el-table-column lable="操作" width="100">
          <template #default="scope">
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="del(scope.row.projectId)"></el-button>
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

  <el-dialog title="项目信息" v-model="data.formVisible" width="30%" destroy-on-close>
    <el-form ref="formRef" :model="data.form" :rules="data.rules" label-width="130px" style="padding: 20px 30px 10px 0">
      <el-form-item prop="projectId" label="项目号">
        <el-input v-model="data.form.projectId" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="projectName" label="项目名称">
        <el-input v-model="data.form.projectName" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="projectSource" label="项目来源">
        <el-input v-model="data.form.projectSource" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="projectType" label="项目类型">
        <el-select style="width: 100%" v-model="data.form.projectType">
          <el-option label="国家级项目" value="1"></el-option>
          <el-option label="省部级项目" value="2"></el-option>
          <el-option label="市厅级项目" value="3"></el-option>
          <el-option label="企业合作级项目" value="4"></el-option>
          <el-option label="其它类型项目" value="5"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="startDate" label="开始年份">
        <el-input v-model="data.form.startDate" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="endDate" label="结束年份">
        <el-input v-model="data.form.endDate" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="data.formVisible = false">取 消</el-button>
        <el-button type="primary" @click="save">保 存</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script  setup>
import { reactive, ref } from "vue";
import {Search} from "@element-plus/icons-vue";
import request from "@/utils/request.js";
import {ElMessage, ElMessageBox} from "element-plus";

const data = reactive({
  projectId: null,
  projectName: null,
  ifUpdate: 0,
  pageNum: 1,
  pageSize: 5,
  total: 0,
  tableData:[],
  formVisible: false,
  form: {},
  rules: {
    projectId: [
      { required: true, message: '请填写项目序号', trigger: 'blur' }
    ],
    projectName: [
      { required: true, message: '请填写项目名称', trigger: 'blur' }
    ],
    projectSource: [
      { required: true, message: '请填写项目来源', trigger: 'blur' }
    ],
    projectType: [
      { required: true, message: '请填写项目类型', trigger: 'blur' }
    ],
    startDate: [
      { required: true, message: '请填写开始年份', trigger: 'blur' }
    ],
    endDate: [
      { required: true, message: '请填写结束年份', trigger: 'blur' }
    ],
  },
  rows: []
})

const formRef = ref()

const load = () => {
  request.get('project/selectProject', {
    params: {
      pageNum:data.pageNum,
      pageSize: data.pageSize,
      projectId: data.projectId,
      projectName: data.projectName
    }
  }).then(res => {
    if (res.code === '200') {
      data.tableData = res.data.list
      data.total = res.data.total
    } else {
      ElMessage.error(res.msg)
    }
  })
}
load()

const reset = () => {
  data.projectId = null
  load()
}

const handleAdd = () => {
  data.formVisible = true
  data.form = {}
}

const add = () => {
  // formRef 是表单的引用
  formRef.value.validate((valid) => {
    if (valid) {
      request.post('/project/addInfo', data.form).then(res => {
        if (res.code === '200') {
          data.formVisible = false
          ElMessage.success('新增成功')
          load()
        } else {
          ElMessage.error(res.msg)
        }
      })
    }
  })
}

const handleEdit = (row) => {
  data.ifUpdate = 1
  data.form = JSON.parse(JSON.stringify(row)) // 深度拷贝数据
  data.formVisible = true
}

const update = () => {
  // formRef 是表单的引用
  formRef.value.validate((valid) => {
    if (valid) {
      request.put('/project/updateInfo', data.form).then(res => {
        if (res.code === '200') {
          data.formVisible = false
          data.ifUpdate = 0
          ElMessage.success('修改成功')
          load()
        } else {
          ElMessage.error(res.msg)
        }
      })
    }
  })
}

const save = () => {
  data.ifUpdate === 1 ? update() : add()
  data.ifUpdata = 0
}

const del = (projectId) => {
  ElMessageBox.confirm('删除后无法恢复，您确认删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete('/project/deleteInfo/' + projectId).then(res => {
      if (res.code === '200') {
        ElMessage.success('删除成功')
        load()
      } else {
        ElMessage.error(res.msg)
      }
    })
  }).catch(err => {})
}

const handleSelectionChange = (rows) => { // rows 就是实际选择的数组
  data.rows = rows
}

const deleteBatch = () => {
  if (data.rows.length === 0) {
    ElMessage.warning('请选择数据')
    return
  }
  ElMessageBox.confirm('删除后无法恢复，您确认删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete('/project/deleteBatch', { data: data.rows }).then(res => {
      if (res.code === '200') {
        ElMessage.success('批量删除成功')
        load()
      } else {
        ElMessage.error(res.msg)
      }
    })
  }).catch(err => {})
}

</script>