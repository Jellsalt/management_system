package com.example.controller;

import cn.hutool.poi.excel.ExcelUtil;
import cn.hutool.poi.excel.ExcelWriter;
import com.example.common.Result;
import com.example.dto.CourseDto;
import com.example.dto.EssayDto;
import com.example.dto.ProjectDto;
import com.example.entity.*;
import com.example.exception.CustomerException;
import com.example.service.*;
import jakarta.annotation.Resource;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
public class WebController {

    @Resource
    AdminService adminService;
    @Resource
    TeacherService teacherService;
    @Resource
    EssayService essayService;
    @Resource
    ProjectService projectService;
    @Resource
    CourseService courseService;

    // 表示这是一个 get 请求的接口
    @GetMapping("/") // 接口的路径，全局唯一的
    public Result hello() {
        return Result.success("hello");
    }

    @PostMapping("/login")
    public Result login(@RequestBody User user) {
        User dbUser = null;
        if ("admin".equals(user.getRole())) {
            dbUser = adminService.login(user);
        } else if ("teacher".equals(user.getRole())) {
            dbUser = teacherService.login(user);
        } else {
            throw new CustomerException("非法请求");
        }
        return Result.success(dbUser);
    }

    @PostMapping("/register")
    public Result register(@RequestBody Teacher teacher) {
        teacherService.register(teacher);
        return Result.success();
    }

    @GetMapping("/export")
    public void exportData(String teacherId, Integer startYear, Integer endYear, HttpServletResponse response) throws Exception {
        // 数据查询
        List<TeacherInfo> teacher = adminService.selectTeacher(teacherId);
        List<EssayDto> essay = adminService.selectEssay(teacherId, startYear, endYear);
        List<ProjectDto> project = adminService.selectProject(teacherId, startYear, endYear);
        List<CourseDto> course = adminService.selectCourse(teacherId, startYear, endYear);

        // 设置响应头
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); // 修正拼写
        String filename = "教学科研信息.xlsx";
        response.setHeader("Content-Disposition",
                "attachment; filename*=UTF-8''" + URLEncoder.encode(filename, "UTF-8"));

        try (ExcelWriter writer = ExcelUtil.getWriter(true);
             ServletOutputStream os = response.getOutputStream()) {
            // 教师信息Sheet
            writer.setSheet("教师信息");
            writer.reset();
            writer.addHeaderAlias("teacherId", "教师工号");
            writer.addHeaderAlias("teacherName", "教师名称");
            writer.addHeaderAlias("gender", "性命");
            writer.addHeaderAlias("jobTitle", "职称");
            writer.setOnlyAlias(true);
            writer.write(teacher);
            // 论文信息Sheet
            writer.setSheet("论文信息");
            writer.reset();
            writer.addHeaderAlias("essayId", "论文序号");
            writer.addHeaderAlias("essayName", "论文名称");
            writer.addHeaderAlias("essaySource", "发表源");
            writer.addHeaderAlias("essayDate", "发表年份");
            writer.addHeaderAlias("essayType", "论文类型");
            writer.addHeaderAlias("essayLevel", "论文级别");
            writer.addHeaderAlias("rank", "排名");
            writer.addHeaderAlias("corresponding", "通讯作者");
            writer.setOnlyAlias(true);
            writer.write(essay);
            // 项目信息Sheet
            writer.setSheet("项目信息");
            writer.reset();
            writer.addHeaderAlias("projectId", "项目号");
            writer.addHeaderAlias("projectName", "项目名称");
            writer.addHeaderAlias("projectSource", "项目来源");
            writer.addHeaderAlias("projectType", "项目类型");
            writer.addHeaderAlias("cost", "总经费");
            writer.addHeaderAlias("startDate", "开始年份");
            writer.addHeaderAlias("endDate", "结束年份");
            writer.addHeaderAlias("rank", "排名");
            writer.addHeaderAlias("subCost", "承担经费");
            writer.setOnlyAlias(true);
            writer.write(project);
            // 课程信息Sheet
            writer.setSheet("课程信息");
            writer.reset();
            writer.addHeaderAlias("courseId", "课程号");
            writer.addHeaderAlias("courseName", "课程名称");
            writer.addHeaderAlias("creditHour", "学时");
            writer.addHeaderAlias("courseType", "课程类型");
            writer.addHeaderAlias("year", "年份");
            writer.addHeaderAlias("semester", "学期");
            writer.addHeaderAlias("hour", "主讲学时");
            writer.setOnlyAlias(true);
            writer.write(course);

            writer.flush(os);
        }
    }
}
