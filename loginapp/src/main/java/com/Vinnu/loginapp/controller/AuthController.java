package com.Vinnu.loginapp.controller;

import com.Vinnu.loginapp.model.User;
import com.Vinnu.loginapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        userService.registerUser(user);
        return "Registered successfully!";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        boolean isAuthenticated = userService.loginUser(user.getUsername(), user.getPassword());
        return isAuthenticated ? "Login successful!" : "Invalid credentials!";
    }
}
