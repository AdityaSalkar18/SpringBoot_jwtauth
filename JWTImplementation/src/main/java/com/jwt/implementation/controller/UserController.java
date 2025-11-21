package com.jwt.implementation.controller;


import com.jwt.implementation.dto.LoginDto;
import com.jwt.implementation.entity.User;
import com.jwt.implementation.response.LoginResponse;
import com.jwt.implementation.service.JWTService;
import com.jwt.implementation.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JWTService jwtService;

    @PostMapping("/auth/signup")
    @CrossOrigin(origins = "http://localhost:5173/")
    public ResponseEntity<User> PostMethodName(@RequestBody User user){
        User user2 = userService.signup(user);
        return ResponseEntity.ok(user2);

    }

    @PostMapping("/auth/login")
    @CrossOrigin(origins = "http://localhost:5173/")
    public ResponseEntity<LoginResponse> loginUser(@RequestBody LoginDto loginDto){
        User user = userService.loginUser(loginDto);

        String jwtToken = jwtService.generateToken(new HashMap<>(), user);

        LoginResponse loginResponse = new LoginResponse();

        loginResponse.setToken(jwtToken);
        loginResponse.setTokenExpireTime(jwtService.getExpirationTime());

        return ResponseEntity.ok(loginResponse);

    }

    @GetMapping("/getUsers")
    @CrossOrigin(origins = "http://localhost:5173")
    public ResponseEntity<List<User>> getAllUsers(){

        List<User> users = userService.getAllUsers();

        return ResponseEntity.ok(users);
    }




}
