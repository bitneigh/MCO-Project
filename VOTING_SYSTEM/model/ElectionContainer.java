package com.yourcollege.voting.model;
import java.util.List;

public class ElectionContainer {
    private List<PositionGroup> candidates;
    private List<String> voters;
    private String deadline;

    // Getters and Setters
    public List<PositionGroup> getCandidates() { return candidates; }
    public void setCandidates(List<PositionGroup> candidates) { this.candidates = candidates; }
    public List<String> getVoters() { return voters; }
    public void setVoters(List<String> voters) { this.voters = voters; }
    public String getDeadline() { return deadline; }
    public void setDeadline(String deadline) { this.deadline = deadline; }
}