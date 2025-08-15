package com.example.mapper;

import com.example.dto.EssayDto;
import com.example.entity.Essay;
import com.example.entity.Essay;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;


public interface EssayMapper {

    List<EssayDto> selectAll(String teacherId, Integer essayId, String essayName, Integer startYear, Integer endYear);

    void insertEssay(EssayDto essayDto);
    void insertTeacherEssay(String teacherId, EssayDto essayDto);

    void updateEssay(EssayDto essayDto);

    void updateTeacherEssay(String teacherId, EssayDto essayDto);

    @Select("select essayId from `teacheressay` where teId = #{teId}")
    Integer selectEssayId(Integer teId);

    @Delete("delete from `essay` where essayId = #{essayId}")
    void deleteEssay(Integer essayId);

    @Delete("delete from `teacheressay` where teacherId = #{teacherId} and essayId = #{essayId}")
    void deleteTeacherEssay(Integer essayId, String teacherId);

    @Select("select * from `teacheressay` where essayId = #{essayId} and corresponding = 1")
    List<Essay> selectCorresponding(Integer essayId);

    @Select("select * from `teacheressay` where essayId = #{essayId}")
    List<Essay> selectById(Integer essayId);

    @Select("select * from `teacheressay` where essayId = #{essayId} and `rank` = #{rank}")
    List<EssayDto> checkRank(Integer essayId, Integer rank);

    List<Essay> selectEssay(Integer essayId, String essayName);

    void insertInfo(Essay essay);

    void updateInfo(Essay essay);

    @Delete("delete from `essay` where essayId = #{essayId}")
    void deleteInfo(Integer essayId);

    @Delete("delete from `teacheressay` where essayId = #{essayId}")
    void deleteTeacher(Integer essayId);
}
