package com.SRS.VOTING_SYSTEM.model;

public class CandidateEntry {
    private String name;
    private int votes;
    private String color;

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getVotes() { return votes; }
    public void setVotes(int votes) { this.votes = votes; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
}