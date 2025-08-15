<template>
  <div>
    <div class="card" style="margin-bottom: 5px">
      <el-input clearable @clear="load" style="width: 260px; margin-right: 5px" v-model="data.essayId" placeholder="请输入论文序号" :prefix-icon="Search"></el-input>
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
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="del(scope.row.teId)"></el-button>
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

  <el-dialog title="发表论文" v-model="data.formVisible" width="30%" destroy-on-close>
    <el-form ref="formRef" :model="data.form" :rules="data.rules" label-width="130px" style="padding: 20px 30px 10px 0">
      <el-form-item prop="essayId" label="论文序号">
        <el-input v-model="data.form.essayId" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="essayName" label="论文名称">
        <el-input v-model="data.form.essayName" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="essaySource" label="发表源">
        <el-input v-model="data.form.essaySource" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="essayDate" label="发表年份">
        <el-input v-model="data.form.essayDate" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="essayType" label="类型">
        <el-select style="width: 100%" v-model="data.form.essayType">
          <el-option label="full paper" value="1"></el-option>
          <el-option label="short paper" value="2"></el-option>
          <el-option label="poster paper" value="3"></el-option>
          <el-option label="demo paper" value="4"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="essayLevel" label="级别">
        <el-select style="width: 100%" v-model="data.form.essayLevel">
          <el-option label="CCF-A" value="1"></el-option>
          <el-option label="CCF-B" value="2"></el-option>
          <el-option label="CCF-C" value="3"></el-option>
          <el-option label="中文CCF-A" value="4"></el-option>
          <el-option label="中文CCF-B" value="5"></el-option>
          <el-option label="无级别" value="6"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="rank" label="排名">
        <el-input v-model="data.form.rank" autocomplete="off" />
      </el-form-item>
      <el-form-item prop="corresponding" label="是否是通讯作者">
        <el-select style="width: 100%" v-model="data.form.corresponding">
          <el-option label="是" value="1"></el-option>
          <el-option label="否" value="0"></el-option>
        </el-select>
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
  essayId: null,
  essayName: null,
  ifUpdate: 0,
  pageNum: 1,
  pageSize: 5,
  total: 0,
  tableData:[],
  formVisible: false,
  form: {},
  rules: {
    essayId: [
      { required: true, message: '请填写论文序号', trigger: 'blur' }
    ],
    essayName: [
      { required: true, message: '请填写论文名称', trigger: 'blur' }
    ],
    essaySource: [
      { required: true, message: '请填写发表源', trigger: 'blur' }
    ],
    essayDate: [
      { required: true, message: '请填写发表年份', trigger: 'blur' }
    ],
    essayType: [
      { required: true, message: '请填写类型', trigger: 'blur' }
    ],
    essayLevel: [
      { required: true, message: '请填写级别', trigger: 'blur' }
    ],
    rank: [
      { required: true, message: '请填写排名', trigger: 'blur' }
    ],
    corresponding: [
      { required: true, message: '是否是通讯作者', trigger: 'blur' }
    ],

  },
  rows: []
})

const formRef = ref()

const load = () => {
  request.get('essay/selectPage', {
    params: {
      pageNum:data.pageNum,
      pageSize: data.pageSize,
      teacherId: data.teacher?.teacherId,
      essayId: data.essayId,
      essayName: data.essayName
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
  data.essayId = null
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
      request.post('/essay/add', data.form, {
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
      request.put('/essay/update', data.form, {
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

const del = (teId) => {
  ElMessageBox.confirm('删除后无法恢复，您确认删除吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete('/essay/delete/' + teId, {
      params: {
        teacherId: data.teacher?.teacherId,
      }
    }).then(res => {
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
    request.delete('/essay/deleteBatch', { data: data.rows }).then(res => {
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