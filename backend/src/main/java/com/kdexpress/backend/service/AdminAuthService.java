package com.kdexpress.backend.service;

import com.kdexpress.backend.dto.LoginRequest;
import com.kdexpress.backend.dto.LoginResponse;
import com.kdexpress.backend.model.AdminUser;
import com.kdexpress.backend.repository.AdminUserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final String defaultUsername;
    private final String defaultPassword;

    public AdminAuthService(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            TokenService tokenService,
            @Value("${app.admin.default-username}") String defaultUsername,
            @Value("${app.admin.default-password}") String defaultPassword
    ) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
        this.defaultUsername = defaultUsername;
        this.defaultPassword = defaultPassword;
    }

    @PostConstruct
    public void ensureDefaultAdmin() {
        if (!adminUserRepository.existsByUsername(defaultUsername)) {
            AdminUser admin = new AdminUser();
            admin.setUsername(defaultUsername);
            admin.setPasswordHash(passwordEncoder.encode(defaultPassword));
            adminUserRepository.save(admin);
        }
    }

    public LoginResponse login(LoginRequest request) {
        AdminUser admin = adminUserRepository.findByUsername(request.username())
                .orElseThrow(() -> new IllegalArgumentException("Invalid username or password"));
        if (!passwordEncoder.matches(request.password(), admin.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid username or password");
        }
        return new LoginResponse(tokenService.issue(admin.getUsername()), admin.getUsername());
    }
}
