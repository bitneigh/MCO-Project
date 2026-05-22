package controller;

import model.ElectionContainer;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/election")
@CrossOrigin(origins = "*")
public class ElectionController {

    // Central in-memory state representation
    private ElectionContainer electionState = new ElectionContainer();

    public ElectionController() {
        electionState.setCandidates(new ArrayList<>());
        electionState.setVoters(new ArrayList<>());
        electionState.setDeadline("");
    }

    // FR-4: Real-time Analytics & Voter Interface Endpoint
    @GetMapping("/data")
    public ResponseEntity<ElectionContainer> getElectionData() {
        return ResponseEntity.ok(this.electionState);
    }

    // FR-2 & FR-3: Organizer Dashboard Configuration Endpoint
    @PostMapping("/save")
    public ResponseEntity<String> saveConfiguration(@RequestBody ElectionContainer uploadedConfig) {
        if (this.electionState.getVoters() != null && uploadedConfig.getVoters() == null) {
            uploadedConfig.setVoters(this.electionState.getVoters());
        }

        this.electionState = uploadedConfig;
        System.out.println("LOG: [ADMIN] Administrative dashboard configuration updated.");
        return ResponseEntity.ok("{\"status\":\"saved\"}");
    }

    // FR-5 & FR-6: Balloting Logic at Identity Checking Context
    @PostMapping("/vote")
    public ResponseEntity<String> processStudentVote(@RequestBody Map<String, Object> payload) {
        String studentId = (String) payload.get("studentId");
        System.out.println("LOG: [VOTE] Processing submission from Student UID: " + studentId);

        if (studentId == null || studentId.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("{\"error\":\"Invalid Student ID reference\"}");
        }

        if (this.electionState.getVoters() == null) {
            this.electionState.setVoters(new ArrayList<>());
        }

        List<String> registeredVoters = this.electionState.getVoters();

        if (!registeredVoters.contains(studentId)) {
            registeredVoters.add(studentId);
        }

        System.out.println("LOG: [VOTE] Successfully recorded ballot entry. Total registered voter footprint: " + registeredVoters.size());
        return ResponseEntity.ok("{\"status\":\"ballot_committed\"}");
    }

    // Endpoint para sa Reset Button na nasa app.js line 278
    @PostMapping("/reset")
    public ResponseEntity<String> resetElectionState() {
        this.electionState = new ElectionContainer();
        this.electionState.setCandidates(new ArrayList<>());
        this.electionState.setVoters(new ArrayList<>());
        this.electionState.setDeadline("");
        System.out.println("LOG: [SYSTEM] Factory reset action run on server data state container.");
        return ResponseEntity.ok("{\"status\":\"purged\"}");
    }
}