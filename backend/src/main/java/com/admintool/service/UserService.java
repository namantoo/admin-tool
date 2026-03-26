package com.admintool.service;

import com.admintool.dto.DashboardStats;
import com.admintool.dto.UpdateUserRequest;
import com.admintool.dto.UserDto;
import com.admintool.model.Role;
import com.admintool.model.User;
import com.admintool.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream().map(UserDto::from).toList();
    }

    public UserDto getUserById(Long id) {
        return userRepository.findById(id)
                .map(UserDto::from)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + id));
    }

    @Transactional
    public UserDto updateUser(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + id));

        if (request.getName() != null) user.setName(request.getName());
        if (request.getActive() != null) user.setActive(request.getActive());
        if (request.getRole() != null) {
            user.setRole(Role.valueOf(request.getRole()));
        }

        return UserDto.from(userRepository.save(user));
    }

    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new IllegalArgumentException("User not found: " + id);
        }
        userRepository.deleteById(id);
    }

    public DashboardStats getDashboardStats() {
        long total = userRepository.count();
        long active = userRepository.countByActive(true);
        long admins = userRepository.countByRole(Role.ROLE_ADMIN);

        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        long newThisMonth = userRepository.findAll().stream()
                .filter(u -> u.getCreatedAt() != null && u.getCreatedAt().isAfter(startOfMonth))
                .count();

        return DashboardStats.builder()
                .totalUsers(total)
                .activeUsers(active)
                .adminUsers(admins)
                .newUsersThisMonth(newThisMonth)
                .build();
    }
}
