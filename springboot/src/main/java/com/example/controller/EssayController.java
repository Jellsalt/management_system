package com.example.controller;

import com.example.common.Result;
import com.example.dto.EssayDto;
import com.example.entity.Essay;
import com.example.service.EssayService;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/essay")
public class EssayController {

    @Resource
    EssayService essayService;

    @PostMapping("/add")
    public Result add(@RequestBody EssayDto essayDto,
                      @RequestParam(required = false) String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        essayService.add(essayDto, teacherId);
        return Result.success();
    }

    @PutMapping("/update")
    public Result update(@RequestBody EssayDto essayDto,
                         @RequestParam(required = false) String teacherId) {  // @RequestBody 接收前端传来的 json 参数
        essayService.update(essayDto, teacherId);
        return Result.success();
    }

    @DeleteMapping("/delete/{teId}")
    public Result delete(@PathVariable Integer teId,
                         @RequestParam(required = false) String teacherId) {  // @PathVariable 接收前端传来的路径参数
        essayService.deleteByTeId(teId, teacherId);
        return Result.success();
    }

    @GetMapping("/selectPage")
    public Result selectPage(@RequestParam(defaultValue = "1") Integer pageNum,
                             @RequestParam(defaultValue = "10") Integer pageSize,
                             @RequestParam(required = false) String teacherId,
                             @RequestParam(required = false) Integer essayId,
                             @RequestParam(required = false) String essayName,
                             @RequestParam(required = false) Integer startYear,
                             @RequestParam(required = false) Integer endYear) {
        PageInfo<EssayDto> pageInfo = essayService.selectPage(pageNum, pageSize, teacherId, essayId, essayName, startYear, endYear);
        return Result.success(pageInfo); // 返回的是分页的对象
    }


    @GetMapping("/selectEssay")
    public Result selectEssay(@RequestParam(defaultValue = "1") Integer pageNum,
                                @RequestParam(defaultValue = "10") Integer pageSize,
                                @RequestParam(required = false) Integer essayId,
                              @RequestParam(required = false) String essayName) {
        PageInfo<Essay> pageInfo = essayService.selectEssay(pageNum, pageSize, essayId, essayName);
        return Result.success(pageInfo); // 返回的是分页的对象
    }

    @PostMapping("/addInfo")
    public Result addInfo(@RequestBody Essay essay) {  // @RequestBody 接收前端传来的 json 参数
        essayService.addInfo(essay);
        return Result.success();
    }

    @PutMapping("/updateInfo")
    public Result updateInfo(@RequestBody Essay essay) {  // @RequestBody 接收前端传来的 json 参数
        essayService.updateInfo(essay);
        return Result.success();
    }

    @DeleteMapping("/deleteInfo/{essayId}")
    public Result deleteInfo(@PathVariable Integer essayId) {  // @PathVariable 接收前端传来的路径参数
        essayService.deleteInfo(essayId);
        return Result.success();
    }

}
