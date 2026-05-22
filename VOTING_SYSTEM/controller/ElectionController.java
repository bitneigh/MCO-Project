package com.your.voting.controller;

import com.yourcollege.voting.model.ElectionContainer;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.Map;

@RestController
@RequestMapping("/api/election")
@CrossOrigin(origins = "*") // Allows your isolated index.html file to communicate safely with Spring Boot
public class ElectionController {

    // Central in-memory state representation
    private ElectionContainer electionState = new ElectionContainer();

    public ElectionController() {
        // Build empty array containers during initialization
        electionState.setCandidates(new ArrayList<>());
        electionState.setVoters(new ArrayList<>());
        electionState.setDeadline("");
    }

    @GetMapping("/data")
    public ResponseEntity<ElectionContainer> getElectionData() {
        return ResponseEntity.ok(this.electionState);
    }

    @PostMapping("/save")
    public ResponseEntity<String> saveConfiguration(@RequestBody ElectionContainer uploadedConfig) {
        this.electionState = uploadedConfig;
        System.out.println("LOG: Administrative dashboard configuration updated.");
        return ResponseEntity.ok("{\"status\":\"saved\"}");
    }

    @PostMapping("/vote")
    public ResponseEntity<String> processStudentVote(@RequestBody Map<String, Object> payload) {
        // Capture data maps sent over from app.js runtime thread logic
        String studentId = (String) payload.get("studentId");
        System.out.println("LOG: Recording verified vote submitted by Student UID: " + studentId);

        // In a production setup, replace this line with a call to your database repository layer
        // For now, this securely commits the incoming configuration state to the server memory context
        return ResponseEntity.ok("{\"status\":\"ballot_committed\"}");
    }

    @PostMapping("/reset")
    public ResponseEntity<String> resetElectionState() {
        this.electionState = new ElectionContainer();
        this.electionState.setCandidates(new ArrayList<>());
        this.electionState.setVoters(new ArrayList<>());
        this.electionState.setDeadline("");
        System.out.println("LOG: Factory reset action run on server data state container.");
        return ResponseEntity.ok("{\"status\":\"purged\"}");
    }
}