package com.example.mapper;

import com.example.dto.ProjectDto;
import com.example.entity.Project;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;


public interface ProjectMapper {

    List<ProjectDto> selectAll(String teacherId, String projectId, Integer startYear,  Integer endYear);

    ProjectDto selectById(String projectId, String teacherId);

    void insertProject(ProjectDto projectDto);

    void insertTeacherProject(String teacherId, ProjectDto projectDto);

    void updateCost(String projectId, float cost);

    @Select("select subCost from `teacherproject` where projectId = #{projectId}")
    float[] selectSubCost(String projectId);

    void updateProject(ProjectDto projectDto);

    void updateTeacherProject(String teacherId, ProjectDto projectDto);

    @Delete("delete from `teacherproject` where tpId = #{tpId}")
    void deleteTeacherProject(Integer tpId);

    List<Project> selectProject(String projectId, String projectName);

    void insertInfo(Project project);

    void updateInfo(Project project);

    @Delete("delete from `project` where projectId = #{projectId}")
    void deleteInfo(String projectId);


    @Select("select * from `teacherproject` where tpId = #{tpId}")
    ProjectDto selectProjectDto(Integer tpId);

    @Delete("delete from `teacherproject` where projectId = #{projectId}")
    void deleteTeacher(String projectId);

    @Select("select * from `teacherproject` where projectId = #{projectId} and `rank` = #{rank}")
    List<ProjectDto> checkRank(String projectId, Integer rank);
}
