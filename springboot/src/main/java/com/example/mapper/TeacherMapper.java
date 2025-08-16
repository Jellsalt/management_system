package com.example.mapper;

import com.example.entity.Teacher;
import com.example.entity.TeacherInfo;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;


public interface TeacherMapper {

    List<Teacher> selectAll(String teacherId);

    void insert(Teacher teacher);

    void insertTeacherInfo(TeacherInfo teacherInfo);

    @Select("select * from `teacher` where username = #{username}")
    Teacher selectByUsername(String username);

    void updateById(Teacher teacher);

    void updateTeacherInfo(TeacherInfo teacherInfo);

    @Delete("delete from `teacher` where id = #{id}")
    void deleteById(Integer id);

    List<TeacherInfo> selectInfo(TeacherInfo teacherInfo);

    @Select("select * from `teacherInfo` where username = #{username}")
    TeacherInfo selectId(String username);
}
