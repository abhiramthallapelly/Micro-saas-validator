package com.microsaas.validator.modules.auth.presentation;

import com.microsaas.validator.modules.auth.application.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody AuthDto.RegisterRequest request) {
        authService.register(request);
        return new ResponseEntity<>("User registered successfully", HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthDto.AuthResponse> login(@Valid @RequestBody AuthDto.LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/me")
    public ResponseEntity<AuthDto.UserResponse> getCurrentUserProfile() {
        com.microsaas.validator.modules.auth.domain.User user = authService.getCurrentUser();
        return ResponseEntity.ok(new AuthDto.UserResponse(
                user.getEmail(),
                user.getFullName(),
                user.getRoles().stream().findFirst().map(Enum::name).orElse("USER")));
    }
}
