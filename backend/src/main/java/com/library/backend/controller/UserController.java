package com.library.backend.controller;

import com.library.backend.model.Loan;
import com.library.backend.model.User;
import com.library.backend.repository.LoanRepository;
import com.library.backend.repository.UserRepository;
import com.library.backend.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LoanRepository loanRepository;

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        List<Loan> history = loanRepository.findByUserId(user.getId());

        Map<String, Object> profile = new HashMap<>();
        profile.put("id", user.getId());
        profile.put("name", user.getName());
        profile.put("email", user.getEmail());
        profile.put("membershipDate", user.getMembershipDate());
        profile.put("activeLoanCount", user.getActiveLoanCount());
        profile.put("maxLoanLimit", user.getMaxLoanLimit());
        profile.put("borrowHistory", history);

        return ResponseEntity.ok(profile);
    }
}
