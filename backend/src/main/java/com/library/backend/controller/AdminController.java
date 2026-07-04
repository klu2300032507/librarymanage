package com.library.backend.controller;

import com.library.backend.model.Loan;
import com.library.backend.model.LoanStatus;
import com.library.backend.repository.BookRepository;
import com.library.backend.repository.LoanRepository;
import com.library.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private LoanRepository loanRepository;
    @Autowired
    private BookRepository bookRepository;
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        List<Loan> allLoans = loanRepository.findAll();
        long currentBorrowed = allLoans.stream().filter(l -> l.getStatus() == LoanStatus.ACTIVE).count();
        long returned = allLoans.stream().filter(l -> l.getStatus() == LoanStatus.RETURNED).count();
        
        BigDecimal pendingFine = allLoans.stream()
            .filter(l -> l.getStatus() == LoanStatus.ACTIVE && l.getDueDate().isBefore(LocalDate.now()))
            .map(l -> BigDecimal.valueOf(java.time.temporal.ChronoUnit.DAYS.between(l.getDueDate(), LocalDate.now()) * 10))
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        long dueTomorrow = allLoans.stream()
            .filter(l -> l.getStatus() == LoanStatus.ACTIVE && l.getDueDate().isEqual(LocalDate.now().plusDays(1)))
            .count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalBooks", bookRepository.count());
        stats.put("totalUsers", userRepository.count());
        stats.put("booksBorrowedAllTime", allLoans.size());
        stats.put("currentBorrowed", currentBorrowed);
        stats.put("returnedBooks", returned);
        stats.put("pendingFine", pendingFine);
        stats.put("dueTomorrow", dueTomorrow);

        return ResponseEntity.ok(stats);
    }
}
