package com.example.mapper;

import com.example.dto.CourseDto;
import com.example.entity.Course;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.util.List;

public interface CourseMapper {

    List<CourseDto> selectAll(String teacherId, String courseId, Integer startYear, Integer endYear);

    void insertTeacherCourse(String teacherId, CourseDto courseDto);

    void updateTeacherCourse(String teacherId, CourseDto courseDto);

    void deleteTeacherCourse(String courseId, Integer tcId);

    List<Course> selectCourse(String courseId, String courseName);

    void insertInfo(Course course);

    void updateInfo(Course course);

    @Delete("delete from `course` where courseId = #{courseId}")
    void deleteInfo(String courseId);

    @Select("select hour from `teachercourse` where courseId = #{courseId}")
    Integer[] selectHour(String courseId);

    @Update("update `course` set creditHour = #{curHour} where courseId = #{courseId}")
    void updateCreditHour(String courseId, Integer curHour);

    @Select("select * from `teachercourse` where tcId = #{tcId}")
    CourseDto selectCourseDto(Integer tcId);
}
