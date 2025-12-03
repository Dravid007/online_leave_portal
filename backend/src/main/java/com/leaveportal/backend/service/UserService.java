package com.leaveportal.backend.service;

import com.leaveportal.backend.model.User;
import com.leaveportal.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepo;
    public UserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public User save(User u) { return userRepo.save(u); }
    public Optional<User> findByEmail(String email) { return userRepo.findByEmail(email); }
    public Optional<User> findById(Long id) { return userRepo.findById(id); }
}
