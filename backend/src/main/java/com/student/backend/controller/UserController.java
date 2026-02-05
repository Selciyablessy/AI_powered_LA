package com.student.backend.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.student.backend.model.User;
import com.student.backend.security.JwtUtil;
import com.student.backend.service.UserService;   

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private JwtUtil jwtUtil;    

    // ===================== GET PROFILE =====================
@GetMapping("/me")
public ResponseEntity<?> getProfile(
        @RequestHeader("Authorization") String token) {

    String jwt = token.replace("Bearer ", "");
    String email = jwtUtil.extractUsername(jwt);

    User user = userService.getUserByEmail(email);

    return ResponseEntity.ok(user);
}

    // ===================== UPDATE PROFILE =====================
@PutMapping("/update/{id}")
public ResponseEntity<?> updateProfile(@PathVariable Long id,
                                       @RequestBody User updatedUser) {
    User user = userService.updateUserById(id, updatedUser);
    return ResponseEntity.ok(user);
}

    // ===================== DELETE ACCOUNT =====================
    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteAccount(@RequestHeader("Authorization") String token) {
        userService.deleteUser(token);
        return ResponseEntity.ok("User deleted successfully");
    }
    // ===================== GET ALL USERS =====================
@GetMapping("/all")
public ResponseEntity<?> getAllUsers() {
    return ResponseEntity.ok(userService.getAllUsers());
}



}
