package com.leaveportal.backend.service;

import com.leaveportal.backend.model.LeaveRequest;
import com.leaveportal.backend.repository.LeaveRequestRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LeaveService {
    private final LeaveRequestRepository repo;
    public LeaveService(LeaveRequestRepository repo) { this.repo = repo; }

    public LeaveRequest create(LeaveRequest lr) { return repo.save(lr); }
    public List<LeaveRequest> getByUser(Long userId) { return repo.findByUserId(userId); }
    public List<LeaveRequest> getByStatus(String status) { return repo.findByStatus(status); }
}
