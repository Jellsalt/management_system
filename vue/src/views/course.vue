<template>
  <div>
    <div class="card" style="margin-bottom: 5px">
      <el-input clearable @clear="load" style="width: 260px; margin-right: 5px" v-model="data.courseId" placeholder="请输入课程号" :prefix-icon="Search"></el-input>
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
        <el-table-column prop="courseId" label="课程号" />
        <el-table-column prop="courseName" label="课程名称" />
        <el-table-column prop="creditHour" label="学时数" />
        <el-table-column prop="courseType" label="课程性质" />
        <el-table-column prop="year" label="年份" />
        <el-table-column prop="semester" label="学期" />
        <el-table-column prop="hour" label="承担学时" />
        <el-table-column lable="操作" width="100">
          <template #default="scope">
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="del(scope.row.tcId)"></el-button>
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

  <el-dialog title="主讲课程" v-model="data.formVisible" width="30%" destroy-on-close>
    <el-form ref="formRef" :model="data.form" :rules="data.rules" label-width="130px" style="padding: 20px 30px 10px 0">
      <el-form-item prop="courseId" label="课程名称">
        <el-select
            v-model="data.form.courseId"
            filterable
            clearable
            placeholder="请选择课程"
            :loading="loading"
            style="width: 100%"
        >
          <el-option
              v-for="item in data.courseOptions"
              :key="item.value"
              :label="item.courseName"
              :value="item.courseId"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="year" label="年份">
        <el-input v-model="data.form.year" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="semester" label="学期">
        <el-select style="width: 100%" v-model="data.form.semester">
          <el-option label="春季学期" value="1"></el-option>
          <el-option label="夏季学期" value="2"></el-option>
          <el-option label="秋季学期" value="3"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="hour" label="承担学时">
        <el-input v-model="data.form.hour" autocomplete="off" />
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
  teacher: JSON.parse(localStorage.getItem('teacher') || "{}"),
  courseOptions: [],
  courseId: null,
  ifUpdate: 0,
  pageNum: 1,
  pageSize: 5,
  total: 0,
  tableData:[],
  formVisible: false,
  form: {},
  rules: {
    courseId: [
      { required: true, message: '请填写课程号', trigger: 'blur' }
    ],
    year: [
      { required: true, message: '请填写年份', trigger: 'blur' }
    ],
    semester: [
      { required: true, message: '请填写学期', trigger: 'blur' }
    ],
    hour: [
      { required: true, message: '请填写承担学时', trigger: 'blur' }
    ],
  },
  rows: []
})

const formRef = ref()

const getCourse = () => {
  request.get('course/selectCourse', {
    params: {
      pageNum:data.pageNum,
      pageSize: data.pageSize,
      courseId: data.courseId
    }
  }).then(res => {
    if (res.code === '200') {
      data.courseOptions = res.data.list
    } else {
      ElMessage.error(res.msg)
    }
  })
}

const load = () => {
  request.get('course/selectPage', {
    params: {
      pageNum:data.pageNum,
      pageSize: data.pageSize,
      teacherId: data.teacher?.teacherId,
      courseId: data.courseId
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
  data.courseId = null
  load()
}

const handleAdd = () => {
  data.formVisible = true
  data.form = {}
  getCourse() // 获取课程信息
}

const add = () => {
  // formRef 是表单的引用
  formRef.value.validate((valid) => {
    if (valid) {
      request.post('/course/add', data.form, {
        params: {
          teacherId: data.teacher?.teacherId,
        }
      }).then(res => {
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
      request.put('/course/update', data.form, {
        params: {
          teacherId: data.teacher?.teacherId,
        }
      }).then(res => {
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

const del = (tcId) => {
  ElMessageBox.confirm('删除后无法恢复，您确认删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete('/course/delete/' + tcId).then(res => {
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
    request.delete('/course/deleteBatch', { data: data.rows }).then(res => {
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