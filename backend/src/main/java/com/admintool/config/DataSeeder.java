package com.admintool.config;

import com.admintool.model.Role;
import com.admintool.model.User;
import com.admintool.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates a default admin account on first boot if no users exist.
 * Credentials are configured via environment variables:
 *
 *   SEED_ADMIN_EMAIL     (default: admin@admintool.com)
 *   SEED_ADMIN_PASSWORD  (default: admin123)
 *   SEED_ADMIN_NAME      (default: Admin)
 *
 * Change these in .env or docker-compose.yml before deploying.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.admin-email:admin@admintool.com}")
    private String adminEmail;

    @Value("${app.seed.admin-password:admin123}")
    private String adminPassword;

    @Value("${app.seed.admin-name:Admin}")
    private String adminName;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin = User.builder()
                .name(adminName)
                .email(adminEmail)
                .password(passwordEncoder.encode(adminPassword))
                .role(Role.ROLE_ADMIN)
                .active(true)
                .build();

        userRepository.save(admin);
        log.info("──────────────────────────────────────────────────");
        log.info("  Default admin created.");
        log.info("  Email   : {}", adminEmail);
        log.info("  Password: {}", adminPassword);
        log.info("  Change these via SEED_ADMIN_* env vars.");
        log.info("──────────────────────────────────────────────────");
    }
}
