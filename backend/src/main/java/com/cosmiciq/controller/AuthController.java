package com.cosmiciq.controller;

import com.cosmiciq.dto.AuthResponse;
import com.cosmiciq.dto.LoginRequest;
import com.cosmiciq.dto.RegisterRequest;
import com.cosmiciq.dto.TokenRefreshRequest;
import com.cosmiciq.entity.Department;
import com.cosmiciq.entity.Employee;
import com.cosmiciq.entity.Role;
import com.cosmiciq.entity.User;
import com.cosmiciq.repository.DepartmentRepository;
import com.cosmiciq.repository.EmployeeRepository;
import com.cosmiciq.repository.RoleRepository;
import com.cosmiciq.repository.UserRepository;
import com.cosmiciq.security.JwtTokenProvider;
import com.cosmiciq.security.UserDetailsImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder encoder;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        log.info("Attempting login for user: {}", loginRequest.getEmail());
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtTokenProvider.generateAccessToken(authentication);
        String refreshToken = jwtTokenProvider.generateRefreshToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String roleName = userDetails.getAuthorities().iterator().next().getAuthority();

        Employee employee = employeeRepository.findByUserId(userDetails.getId()).orElse(null);
        UUID employeeId = employee != null ? employee.getId() : null;
        String firstName = employee != null ? employee.getFirstName() : "Admin";
        String lastName = employee != null ? employee.getLastName() : "User";

        return ResponseEntity.ok(AuthResponse.builder()
                .token(jwt)
                .refreshToken(refreshToken)
                .userId(userDetails.getId())
                .email(userDetails.getUsername())
                .role(roleName)
                .employeeId(employeeId)
                .firstName(firstName)
                .lastName(lastName)
                .build());
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Error: Email is already in use!"));
        }

        // Find or create role
        String roleStr = signUpRequest.getRole();
        if (roleStr == null || roleStr.isEmpty()) {
            roleStr = "ROLE_EMPLOYEE";
        }
        final String finalRoleStr = roleStr;
        Role role = roleRepository.findByName(finalRoleStr)
                .orElseGet(() -> roleRepository.save(Role.builder()
                        .name(finalRoleStr)
                        .description("Default system role " + finalRoleStr)
                        .build()));

        // Create User
        User user = User.builder()
                .email(signUpRequest.getEmail())
                .password(encoder.encode(signUpRequest.getPassword()))
                .role(role)
                .isActive(true)
                .build();

        User savedUser = userRepository.save(user);

        // Find department
        Department department = null;
        if (signUpRequest.getDepartmentId() != null) {
            department = departmentRepository.findById(signUpRequest.getDepartmentId()).orElse(null);
        }

        // Find manager
        Employee manager = null;
        if (signUpRequest.getManagerId() != null) {
            manager = employeeRepository.findById(signUpRequest.getManagerId()).orElse(null);
        }

        // Create Employee
        Employee employee = Employee.builder()
                .user(savedUser)
                .firstName(signUpRequest.getFirstName())
                .lastName(signUpRequest.getLastName())
                .email(signUpRequest.getEmail())
                .jobTitle(signUpRequest.getJobTitle())
                .department(department)
                .manager(manager)
                .hireDate(LocalDate.now())
                .status("ACTIVE")
                .build();

        Employee savedEmployee = employeeRepository.save(employee);

        return ResponseEntity.ok(Map.of(
                "message", "User registered successfully!",
                "userId", savedUser.getId(),
                "employeeId", savedEmployee.getId()
        ));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshJwtToken(@Valid @RequestBody TokenRefreshRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        if (jwtTokenProvider.validateJwtToken(requestRefreshToken)) {
            String email = jwtTokenProvider.getUsernameFromJwtToken(requestRefreshToken);
            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found for token"));
            
            // Create artificial authentication for security context
            UserDetailsImpl userDetails = UserDetailsImpl.build(user);
            UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                    userDetails, null, userDetails.getAuthorities());
            
            String token = jwtTokenProvider.generateAccessToken(authentication);
            String newRefreshToken = jwtTokenProvider.generateRefreshToken(authentication);
            
            Employee employee = employeeRepository.findByUserId(user.getId()).orElse(null);
            UUID employeeId = employee != null ? employee.getId() : null;

            return ResponseEntity.ok(AuthResponse.builder()
                    .token(token)
                    .refreshToken(newRefreshToken)
                    .userId(user.getId())
                    .email(user.getEmail())
                    .role(user.getRole().getName())
                    .employeeId(employeeId)
                    .firstName(employee != null ? employee.getFirstName() : "System")
                    .lastName(employee != null ? employee.getLastName() : "User")
                    .build());
        }

        return ResponseEntity.badRequest().body(Map.of("message", "Refresh token is invalid or expired!"));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser() {
        // Since JWT is stateless, client deletes token. Optionally blacklist or clear context.
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("message", "User logged out successfully!"));
    }
}
