package com.example.controller;

import com.example.common.Result;
import com.example.dto.ProjectDto;
import com.example.entity.Project;
import com.example.service.ProjectService;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/project")
public class ProjectController {

    @Resource
    ProjectService projectService;

    @PostMapping("/add")
    public Result add(@RequestBody ProjectDto projectDto,
                      @RequestParam String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        projectService.add(projectDto, teacherId);
        return Result.success();
    }

    @PutMapping("/update")
    public Result update(@RequestBody ProjectDto projectDto,
                         @RequestParam String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        projectService.update(projectDto, teacherId);
        return Result.success();
    }

    @DeleteMapping("/delete/{tpId}")
    public Result delete(@PathVariable Integer tpId) {  // @PathVariable 接收前端传来的路径参数
        projectService.delete(tpId);
        return Result.success();
    }

    @GetMapping("/selectPage")
    public Result selectPage(@RequestParam(defaultValue = "1") Integer pageNum,
                             @RequestParam(defaultValue = "10") Integer pageSize,
                             @RequestParam(required = false) String teacherId,
                             @RequestParam(required = false) String projectId,
                             @RequestParam(required = false) Integer startYear,
                             @RequestParam(required = false) Integer endYear) {
        PageInfo<ProjectDto> pageInfo = projectService.selectPage(pageNum, pageSize, teacherId, projectId, startYear, endYear);
        return Result.success(pageInfo); // 返回的是分页的对象
    }

    @GetMapping("/selectProject")
    public Result selectProject(@RequestParam(defaultValue = "1") Integer pageNum,
                               @RequestParam(defaultValue = "10") Integer pageSize,
                               @RequestParam(required = false) String projectId,
                                @RequestParam(required = false) String projectName) {
        PageInfo<Project> pageInfo = projectService.selectProject(pageNum, pageSize, projectId, projectName);
        return Result.success(pageInfo); // 返回的是分页的对象
    }

    @PostMapping("/addInfo")
    public Result addInfo(@RequestBody Project project) {  // @RequestBody 接收前端传来的 json 参数
        projectService.addInfo(project);
        return Result.success();
    }

    @PutMapping("/updateInfo")
    public Result updateInfo(@RequestBody Project project) {  // @RequestBody 接收前端传来的 json 参数
        projectService.updateInfo(project);
        return Result.success();
    }

    @DeleteMapping("/deleteInfo/{projectId}")
    public Result deleteInfo(@PathVariable String projectId) {  // @PathVariable 接收前端传来的路径参数
        projectService.deleteInfo(projectId);
        return Result.success();
    }
}
