package com.example.controller;

import com.example.common.Result;
import com.example.dto.CourseDto;
import com.example.entity.Course;
import com.example.service.CourseService;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/course")
public class CourseController {

    @Resource
    CourseService CourseService;

    @PostMapping("/add")
    public Result add(@RequestBody CourseDto courseDto,
                      @RequestParam(required = false) String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        CourseService.add(courseDto, teacherId);
        return Result.success();
    }

    @PutMapping("/update")
    public Result update(@RequestBody CourseDto courseDto,
                         @RequestParam(required = false) String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        CourseService.update(courseDto, teacherId);
        return Result.success();
    }

    @DeleteMapping("/delete/{tcId}")
    public Result delete(@PathVariable Integer tcId) {  // @PathVariable 接收前端传来的路径参数
        CourseService.delete(tcId);
        return Result.success();
    }

    @GetMapping("/selectPage")
    public Result selectPage(@RequestParam(defaultValue = "1") Integer pageNum,
                             @RequestParam(defaultValue = "10") Integer pageSize,
                             @RequestParam(required = false) String teacherId,
                             @RequestParam(required = false) String courseId,
                             @RequestParam(required = false) Integer startYear,
                             @RequestParam(required = false) Integer endYear) {
        PageInfo<CourseDto> pageInfo = CourseService.selectPage(pageNum, pageSize, teacherId, courseId, startYear, endYear);
        return Result.success(pageInfo); // 返回的是分页的对象
    }

    @GetMapping("/selectCourse")
    public Result selectCourse(@RequestParam(defaultValue = "1") Integer pageNum,
                               @RequestParam(defaultValue = "10") Integer pageSize,
                               @RequestParam(required = false) String courseId,
                               @RequestParam(required = false) String courseName) {
        PageInfo<Course> pageInfo = CourseService.selectCourse(pageNum, pageSize, courseId, courseName);
        return Result.success(pageInfo); // 返回的是分页的对象
    }

    @PostMapping("/addInfo")
    public Result addInfo(@RequestBody Course course) {  // @RequestBody 接收前端传来的 json 参数
        CourseService.addInfo(course);
        return Result.success();
    }

    @PutMapping("/updateInfo")
    public Result updateInfo(@RequestBody Course course) {  // @RequestBody 接收前端传来的 json 参数
        CourseService.updateInfo(course);
        return Result.success();
    }

    @DeleteMapping("/deleteInfo/{courseId}")
    public Result deleteInfo(@PathVariable String courseId) {  // @PathVariable 接收前端传来的路径参数
        CourseService.deleteInfo(courseId);
        CourseService.deleteTeacherCourse(courseId, null);
        return Result.success();
    }

}
