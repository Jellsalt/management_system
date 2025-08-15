package com.example.entity;

public class Essay {
    private Integer id;
    private Integer essayId;
    private String essayName;
    private String essaySource;
    private String essayDate;
    private Integer essayType;
    private Integer essayLevel;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getEssayId() {
        return essayId;
    }

    public void setEssayId(Integer essayId) {
        this.essayId = essayId;
    }

    public String getEssayName() {
        return essayName;
    }

    public void setEssayName(String essayName) {
        this.essayName = essayName;
    }

    public String getEssaySource() {
        return essaySource;
    }

    public void setEssaySource(String essaySource) {
        this.essaySource = essaySource;
    }

    public String getEssayDate() {
        return essayDate;
    }

    public void setEssayDate(String essayDate) {
        this.essayDate = essayDate;
    }

    public Integer getEssayType() {
        return essayType;
    }

    public void setEssayType(Integer essayType) {
        this.essayType = essayType;
    }

    public Integer getEssayLevel() {
        return essayLevel;
    }

    public void setEssayLevel(Integer essayLevel) {
        this.essayLevel = essayLevel;
    }
}
