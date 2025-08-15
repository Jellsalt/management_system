package com.example.service;

import com.example.dto.CourseDto;
import com.example.entity.Course;
import com.example.mapper.CourseMapper;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Resource
    CourseMapper courseMapper;

    public void add(CourseDto courseDto, String teacherId) {
        courseMapper.insertTeacherCourse(teacherId, courseDto);
        Integer curHour = 0;
        Integer[] list = courseMapper.selectHour(courseDto.getCourseId());
        for (Integer hour : list) {
            curHour += hour;
        }
        courseMapper.updateCreditHour(courseDto.getCourseId(), curHour);
    }

    public void update(CourseDto courseDto, String teacherId) {
        courseMapper.updateTeacherCourse(teacherId, courseDto);
        Integer curHour = 0;
        Integer[] list = courseMapper.selectHour(courseDto.getCourseId());
        for (Integer hour : list) {
            curHour += hour;
        }
        courseMapper.updateCreditHour(courseDto.getCourseId(), curHour);
    }

    public void delete(Integer tcId) {
        CourseDto courseDto = courseMapper.selectCourseDto(tcId);
        List<Course> course = courseMapper.selectCourse(courseDto.getCourseId(), courseDto.getCourseName());
        Integer curHour = course.get(0).getCreditHour() - courseDto.getHour();
        courseMapper.deleteTeacherCourse(null, tcId);
        courseMapper.updateCreditHour(courseDto.getCourseId(), curHour);
    }

    public PageInfo<CourseDto> selectPage(Integer pageNum, Integer pageSize, String teacherId, String courseId, Integer startYear, Integer endYear) {
        // 开启分页查询
        PageHelper.startPage(pageNum, pageSize);
        List<CourseDto> list = courseMapper.selectAll(teacherId, courseId, startYear, endYear);
        return PageInfo.of(list);
    }


    public PageInfo<Course> selectCourse(Integer pageNum, Integer pageSize, String courseId, String courseName) {
        PageHelper.startPage(pageNum, pageSize);
        List<Course> list = courseMapper.selectCourse(courseId, courseName);
        return PageInfo.of(list);
    }

    public void addInfo(Course course) {
        courseMapper.insertInfo(course);
    }

    public void updateInfo(Course course) {
        courseMapper.updateInfo(course);
    }

    public void deleteInfo(String courseId) {
        courseMapper.deleteInfo(courseId);
    }

    public  void deleteTeacherCourse(String CourseId, Integer tcId) { courseMapper.deleteTeacherCourse(CourseId, tcId); }
}
