package ApplyTrack.controller;

import ApplyTrack.dto.RegisterRequest;
import ApplyTrack.dto.LoginRequest;
import ApplyTrack.model.User;
import ApplyTrack.service.UserService;
import ApplyTrack.config.JwtUtil;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> register(
            @Valid @RequestBody RegisterRequest request) {

        User user = userService.registerUser(request);

        return Map.of(
                "message", "Registration successful",
                "userId", user.getId().toString()
        );
    }

    @PostMapping("/login")
    public Map<String, String> login(
            @Valid @RequestBody LoginRequest request) {

        User user = userService.loginUser(request);

        String token = jwtUtil.generateToken(user.getEmail());

        return Map.of(
                "message", "Login successful",
                "userId", user.getId().toString(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "token", token
        );
    }
}