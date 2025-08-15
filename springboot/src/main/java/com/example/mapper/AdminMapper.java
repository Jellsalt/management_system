package com.example.mapper;

import com.example.dto.CourseDto;
import com.example.dto.EssayDto;
import com.example.dto.ProjectDto;
import com.example.entity.Admin;
import com.example.entity.TeacherInfo;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;


public interface AdminMapper {

    List<Admin> selectAll(Admin admin);

    void insert(Admin admin);

    @Select("select * from `admin` where username = #{username}")
    Admin selectByUsername(String username);

    void updateById(Admin admin);

    @Delete("delete from `admin` where id = #{id}")
    void deleteById(Integer id);

    void insertUser(String username);
    @Select("select * from `teacherinfo` where teacherId = #{teacherId}")
    List<TeacherInfo> selectTeacher(String teacherId);

    List<EssayDto> selectEssay(String teacherId, Integer startYear, Integer endYear);

    List<ProjectDto> selectProject(String teacherId, Integer startYear, Integer endYear);

    List<CourseDto> selectCourse(String teacherId, Integer startYear, Integer endYear);
}
