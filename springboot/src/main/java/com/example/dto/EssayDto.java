package com.example.dto;

public class EssayDto {
    private Integer teId;
    private Integer essayId;
    private String essayName;
    private String essaySource;
    private String essayDate;
    private Integer essayType;
    private Integer essayLevel;
    private Integer rank;
    private Integer corresponding;

    public Integer getTeId() {
        return teId;
    }

    public void setTeId(Integer teId) {
        this.teId = teId;
    }

    public Integer getEssayId() {
        return essayId;
    }

    public void setEssayId(Integer essayId) {
        this.essayId = essayId;
    }

    public Integer getCorresponding() {
        return corresponding;
    }

    public void setCorresponding(Integer corresponding) {
        this.corresponding = corresponding;
    }

    public Integer getRank() {
        return rank;
    }

    public void setRank(Integer rank) {
        this.rank = rank;
    }

    public Integer getEssayLevel() {
        return essayLevel;
    }

    public void setEssayLevel(Integer essayLevel) {
        this.essayLevel = essayLevel;
    }

    public Integer getEssayType() {
        return essayType;
    }

    public void setEssayType(Integer essayType) {
        this.essayType = essayType;
    }

    public String getEssayDate() {
        return essayDate;
    }

    public void setEssayDate(String essayDate) {
        this.essayDate = essayDate;
    }

    public String getEssaySource() {
        return essaySource;
    }

    public void setEssaySource(String essaySource) {
        this.essaySource = essaySource;
    }

    public String getEssayName() {
        return essayName;
    }

    public void setEssayName(String essayName) {
        this.essayName = essayName;
    }
}
