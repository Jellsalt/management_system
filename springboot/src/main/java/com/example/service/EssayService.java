package com.example.service;

import com.example.dto.EssayDto;
import com.example.entity.Essay;
import com.example.exception.CustomerException;
import com.example.mapper.EssayMapper;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EssayService {

    @Resource
    EssayMapper essayMapper;

    public void add(EssayDto essayDto, String teacherId) {
        // 检查是否有通讯作者
        if (essayDto.getCorresponding() == 1) {
            List<Essay> list = essayMapper.selectCorresponding(essayDto.getEssayId());
            if (!list.isEmpty()) {
                throw new CustomerException("该论文已有通讯作者");
            }
        }
        // 检查排名是否重复
        List<EssayDto> essayRank = essayMapper.checkRank(essayDto.getEssayId(), essayDto.getRank());
        if (!essayRank.isEmpty()) {
            throw new CustomerException("排名不能重复");
        }
        // 已有论文时，只插入关系
        List <Essay> list = essayMapper.selectById(essayDto.getEssayId());
        if (list.isEmpty()) {
            essayMapper.insertEssay(essayDto);
        }
        essayMapper.insertTeacherEssay(teacherId, essayDto);
    }

    public void update(EssayDto essayDto, String teacherId) {
        // 检查排名是否重复
        List<EssayDto> essayRank = essayMapper.checkRank(essayDto.getEssayId(), essayDto.getRank());
        if (!essayRank.isEmpty()) {
            throw new CustomerException("排名不能重复");
        }
        // 检查是否有通讯作者
        if (essayDto.getCorresponding() == 1) {
            List<Essay> list = essayMapper.selectCorresponding(essayDto.getEssayId());
            if (!list.isEmpty()) {
                throw new CustomerException("该论文已有通讯作者");
            }
        }
        essayMapper.updateEssay(essayDto);
        essayMapper.updateTeacherEssay(teacherId, essayDto);

    }

    public void deleteByTeId(Integer teId, String teacherId) {
        Integer essayId = essayMapper.selectEssayId(teId);
        essayMapper.deleteEssay(essayId);
        essayMapper.deleteTeacherEssay(teId, teacherId);
    }

    public PageInfo<EssayDto> selectPage(Integer pageNum, Integer pageSize, String teacherId, Integer essayId, String essayName, Integer startYear, Integer endYear) {
        // 开启分页查询
        PageHelper.startPage(pageNum, pageSize);
        List<EssayDto> list = essayMapper.selectAll(teacherId, essayId, essayName, startYear, endYear);
        return PageInfo.of(list);
    }

    public PageInfo<Essay> selectEssay(Integer pageNum, Integer pageSize, Integer essayId, String essayName) {
        PageHelper.startPage(pageNum, pageSize);
        List<Essay> list = essayMapper.selectEssay(essayId, essayName);
        return PageInfo.of(list);
    }

    public void addInfo(Essay essay) {
        List<Essay> dbEssay = essayMapper.selectEssay(essay.getEssayId(), null);
        if (!dbEssay.isEmpty()) {
            throw new CustomerException("论文序号重复");
        }
        essayMapper.insertInfo(essay);
    }

    public void updateInfo(Essay essay) {
        essayMapper.updateInfo(essay);
    }

    public void deleteInfo(Integer essayId) {
        essayMapper.deleteInfo(essayId);
        essayMapper.deleteTeacher(essayId);
    }

}
