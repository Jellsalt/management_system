package com.example.service;

import com.example.dto.ProjectDto;
import com.example.entity.Project;
import com.example.exception.CustomerException;
import com.example.mapper.ProjectMapper;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    @Resource
    ProjectMapper projectMapper;

    public void add(ProjectDto projectDto, String teacherId) {
        List<Project> dbProject = projectMapper.selectProject(projectDto.getProjectId(), null);
        if (dbProject.isEmpty()) {
            throw new CustomerException("不存在该项目，请先添加项目");
        }
        ProjectDto dbProjectDto = projectMapper.selectById(projectDto.getProjectId(), teacherId);
        if (dbProjectDto != null) {
            throw new CustomerException("已有该项目");
        }
        List<ProjectDto> projectRank = projectMapper.checkRank(projectDto.getProjectId(), projectDto.getRank());
        if (!projectRank.isEmpty()) {
            throw new CustomerException("排名不能重复");
        }
        projectMapper.insertTeacherProject(teacherId, projectDto);
        float curCost = 0;
        float[] list = projectMapper.selectSubCost(projectDto.getProjectId());
        for (float sCost : list) {
            curCost += sCost;
        }
        projectMapper.updateCost(projectDto.getProjectId(), curCost);
    }

    public void update(ProjectDto projectDto, String teacherId) {
        List<ProjectDto> projectRank = projectMapper.checkRank(projectDto.getProjectId(), projectDto.getRank());
        if (!projectRank.isEmpty()) {
            throw new CustomerException("排名不能重复");
        }
        projectMapper.updateTeacherProject(teacherId, projectDto);
        float curCost = 0;
        float[] list = projectMapper.selectSubCost(projectDto.getProjectId());
        for (float sCost : list) {
            curCost += sCost;
        }
        projectMapper.updateCost(projectDto.getProjectId(), curCost);
    }

    public void delete(Integer tpId) {
        ProjectDto projectDto = projectMapper.selectProjectDto(tpId);
        List<Project> project = projectMapper.selectProject(projectDto.getProjectId(), null);
        float curCost = project.get(0).getCost() - projectDto.getSubCost();
        projectMapper.deleteTeacherProject(tpId);
        projectMapper.updateCost(projectDto.getProjectId(), curCost);
    }

    public PageInfo<ProjectDto> selectPage(Integer pageNum, Integer pageSize, String teacherId, String projectId, Integer startYear, Integer endYear) {
        // 开启分页查询
        PageHelper.startPage(pageNum, pageSize);
        List<ProjectDto> list = projectMapper.selectAll(teacherId, projectId, startYear, endYear);
        return PageInfo.of(list);
    }

    public PageInfo<Project> selectProject(Integer pageNum, Integer pageSize, String projectId, String projectName) {
        PageHelper.startPage(pageNum, pageSize);
        List<Project> list = projectMapper.selectProject(projectId, projectName);
        return PageInfo.of(list);
    }

    public void addInfo(Project project) {
        List<Project> dbProject = projectMapper.selectProject(project.getProjectId(), null);
        if (!dbProject.isEmpty()) {
            throw new CustomerException("项目号重复");
        }
        projectMapper.insertInfo(project);
    }

    public void updateInfo(Project project) {
        projectMapper.updateInfo(project);
    }

    public void deleteInfo(String projectId) {
        projectMapper.deleteInfo(projectId);
        projectMapper.deleteTeacher(projectId);
    }

}
