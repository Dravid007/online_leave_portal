package com.leaveportal.backend.controller;

import com.leaveportal.backend.model.LeaveRequest;
import com.leaveportal.backend.repository.LeaveRequestRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveRequestRepository leaveRepository;

    public LeaveController(LeaveRequestRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
    }

    @PostMapping("/create")
    public LeaveRequest createLeave(@RequestBody LeaveRequest leave) {
        leave.setStatus("PENDING");
        return leaveRepository.save(leave);
    }

    @GetMapping("/user/{userId}")
    public List<LeaveRequest> getUserLeaves(@PathVariable Long userId) {
        return leaveRepository.findByUserId(userId);
    }
    @PatchMapping("/update/{leaveId}")
public LeaveRequest updateLeaveStatus(@PathVariable Long leaveId,
                                      @RequestParam String status) {
    LeaveRequest leave = leaveRepository.findById(leaveId)
            .orElseThrow(() -> new RuntimeException("Leave not found"));

    if (!status.equals("APPROVED") && !status.equals("REJECTED")) {
        throw new RuntimeException("Invalid status");
    }

    leave.setStatus(status);
    return leaveRepository.save(leave);
}

}
