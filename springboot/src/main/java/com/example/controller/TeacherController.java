package com.example.controller;

import com.example.common.Result;
import com.example.entity.Teacher;
import com.example.entity.TeacherInfo;
import com.example.service.TeacherService;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/teacher")
public class TeacherController {

    @Resource
    TeacherService teacherService;

    @PostMapping("/add")
    public Result add(@RequestBody TeacherInfo teacherInfo) {  // @RequestBody 接收前端传来的 json 参数
        teacherService.addTeacherInfo(teacherInfo);
        return Result.success();
    }

    @PutMapping("/update")
    public Result update(@RequestBody TeacherInfo teacherInfo) {  // @RequestBody 接收前端传来的 json 参数
        teacherService.updateTeacherInfo(teacherInfo);
        return Result.success();
    }

    @DeleteMapping("/delete/{id}")
    public Result delete(@PathVariable Integer id) {  // @PathVariable 接收前端传来的路径参数
        teacherService.deleteById(id);
        return Result.success();
    }

    @DeleteMapping("/deleteBatch")
    public Result deleteBatch(@RequestBody List<Teacher> list) {  // @RequestBody 接收前端传来的 json 数组
        teacherService.deleteBatch(list);
        return Result.success();
    }


    @GetMapping("/selectId") // 完整的请求路径：http://ip:port/teacher/selectAll
    public Result selectId(@RequestParam String username) {
        TeacherInfo dbTeacherInfo = teacherService.selectId(username);
        return Result.success(dbTeacherInfo);
    }

    /**
     * 分页查询
     * @param pageNum： 当前的页码
     * @param pageSize： 每页的个数
     */
    @GetMapping("/selectPage")
    public Result selectPage(@RequestParam(defaultValue = "1") Integer pageNum,
                             @RequestParam(defaultValue = "10") Integer pageSize,
                             //@RequestParam(required = false) String name
                             TeacherInfo teacherInfo) {
        PageInfo<TeacherInfo> pageInfo = teacherService.selectPage(pageNum, pageSize, teacherInfo);
        return Result.success(pageInfo); // 返回的是分页的对象
    }
}
