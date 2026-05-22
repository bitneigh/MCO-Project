package com.SRS.VOTING_SYSTEM.model;
import java.util.List;

public class PositionGroup {
    private String pos;
    private List<CandidateEntry> entries;

    // Getters and Setters
    public String getPos() { return pos; }
    public void setPos(String pos) { this.pos = pos; }
    public List<CandidateEntry> getEntries() { return entries; }
    public void setEntries(List<CandidateEntry> entries) { this.entries = entries; }
}