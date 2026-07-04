package com.library.backend.service;

import com.library.backend.model.*;
import com.library.backend.repository.BookRepository;
import com.library.backend.repository.LoanRepository;
import com.library.backend.repository.UserRepository;
import com.library.backend.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Service
public class LoanService {
    
    @Autowired
    private LoanRepository loanRepository;
    @Autowired
    private BookRepository bookRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private NotificationRepository notificationRepository;

    @Transactional
    public Loan borrowBook(Long userId, Long bookId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(bookId).orElseThrow(() -> new RuntimeException("Book not found"));

        if (user.getActiveLoanCount() >= user.getMaxLoanLimit()) {
            throw new RuntimeException("Maximum loan limit reached.");
        }
        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("No copies available to borrow.");
        }

        Loan loan = new Loan();
        loan.setBook(book);
        loan.setUser(user);
        loan.setIssueDate(LocalDate.now());
        loan.setLoanDuration(15);
        loan.setDueDate(LocalDate.now().plusDays(15));
        loan.setStatus(LoanStatus.ACTIVE);
        loan.setFineAmount(BigDecimal.ZERO);
        loan.setIssuedBy(user.getName()); 
        
        loan = loanRepository.save(loan);

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        user.setActiveLoanCount(user.getActiveLoanCount() + 1);
        userRepository.save(user);

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setMessage("You have successfully borrowed " + book.getTitle() + ". Due date is " + loan.getDueDate() + ".");
        notification.setType(NotificationType.BORROWED);
        notification.setTimestamp(LocalDateTime.now());
        notificationRepository.save(notification);

        return loan;
    }

    @Transactional
    public Loan returnBook(Long loanId) {
        Loan loan = loanRepository.findById(loanId).orElseThrow(() -> new RuntimeException("Loan not found"));
        if (loan.getStatus() != LoanStatus.ACTIVE) {
            throw new RuntimeException("Loan is not active.");
        }

        loan.setReturnDate(LocalDate.now());
        
        long daysLate = ChronoUnit.DAYS.between(loan.getDueDate(), loan.getReturnDate());
        if (daysLate > 2) { 
            BigDecimal fine = BigDecimal.valueOf((daysLate - 2) * 10);
            loan.setFineAmount(fine);
        }

        loan.setStatus(LoanStatus.RETURNED);
        loan = loanRepository.save(loan);

        Book book = loan.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);

        User user = loan.getUser();
        user.setActiveLoanCount(user.getActiveLoanCount() - 1);
        userRepository.save(user);

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setMessage("You have returned " + book.getTitle() + "." + (loan.getFineAmount() != null && loan.getFineAmount().compareTo(BigDecimal.ZERO) > 0 ? " Fine generated: ₹" + loan.getFineAmount() : ""));
        notification.setType(NotificationType.RETURNED);
        notification.setTimestamp(LocalDateTime.now());
        notificationRepository.save(notification);

        return loan;
    }
}
