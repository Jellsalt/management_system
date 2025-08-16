package com.example.service;

import cn.hutool.core.util.StrUtil;
import com.example.entity.Teacher;
import com.example.entity.TeacherInfo;
import com.example.entity.User;
import com.example.exception.CustomerException;
import com.example.mapper.TeacherMapper;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TeacherService {

    @Resource
    TeacherMapper teacherMapper;

    public void add(Teacher teacher) {
        // 根据新的账号查询数据库  是否存在同样账号的数据
        Teacher dbTeacher = teacherMapper.selectByUsername(teacher.getUsername());
        if (dbTeacher != null) {
            throw new CustomerException("账号重复");
        }
        // 默认密码
        if (StrUtil.isBlank(teacher.getPassword())) {
            teacher.setPassword("teacher");
        }
        if (StrUtil.isBlank(teacher.getName())) {
            teacher.setName(teacher.getUsername());
        }
        teacherMapper.insert(teacher);
    }

    public void addTeacherInfo(TeacherInfo teacherInfo) {
        // 先插入到teacher表
        Teacher teacher = new Teacher();
        teacher.setUsername(teacherInfo.getTeacherId());
        teacher.setName(teacherInfo.getTeacherName());
        teacher.setPassword("teacher");
        teacher.setRole("teacher");
        teacherMapper.insert(teacher);
        
        // 再插入到teacherinfo表
        teacherMapper.insertTeacherInfo(teacherInfo);
    }

    public void update(Teacher teacher) {
        teacherMapper.updateById(teacher);
    }

    public void updateTeacherInfo(TeacherInfo teacherInfo) {
        teacherMapper.updateTeacherInfo(teacherInfo);
    }

    public void deleteById(Integer id) {
        teacherMapper.deleteById(id);
    }

    public void deleteBatch(List<Teacher> list) {
        for (Teacher teacher : list) {
            this.deleteById(teacher.getId());
        }
    }

    public List<Teacher> selectAll(String teacherId) {
        return teacherMapper.selectAll(teacherId);
    }

    public TeacherInfo selectId(String username) {
        return teacherMapper.selectId(username);
    }

    public PageInfo<TeacherInfo> selectPage(Integer pageNum, Integer pageSize, TeacherInfo teacherInfo) {
        // 开启分页查询
        PageHelper.startPage(pageNum, pageSize);
        List<TeacherInfo> list = teacherMapper.selectInfo(teacherInfo);
        return PageInfo.of(list);
    }


    public Teacher login(User user) {
        // 验证账号是否存在
        Teacher dbTeacher = teacherMapper.selectByUsername(user.getUsername());
        if (dbTeacher == null) {
            throw new CustomerException("账号不存在");
        }
        // 验证密码是否正确
        if (!dbTeacher.getPassword().equals(user.getPassword())) {
            throw new CustomerException("账号或密码错误");
        }
        return dbTeacher;
    }

    public void register(Teacher teacher) {
        this.add(teacher);
    }


}
