package com.expensetracker.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.expensetracker.model.Expense;
import com.expensetracker.repository.ExpenseRepository;

@Service

public class ExpenseService {
    
    @Autowired
    private ExpenseRepository expenseRepository;

    // Get all expenses
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    // Get expense by ID
    //public Optional<Expense> getExpenseById(Long id) {
     //   return expenseRepository.findById(id);
    //}

    public Expense getExpenseById(Long id) {
    return expenseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Expense not found with id " + id));
    }


    // Add new expense
    public Expense addExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    // Update expense
    public Expense updateExpense(Long id, Expense updatedExpense) {
    return expenseRepository.findById(id)
        .map(exp -> {
            exp.setCategory(updatedExpense.getCategory());
            exp.setDescription(updatedExpense.getDescription());
            exp.setAmount(updatedExpense.getAmount());
            exp.setDate(updatedExpense.getDate());
            exp.setPaymentMethod(updatedExpense.getPaymentMethod());
            return expenseRepository.save(exp);
        })
        .orElseThrow(() -> new RuntimeException("Expense not found"));
}

    

    // Delete expense
    public void deleteExpense(Long id) {
        expenseRepository.deleteById(id);
    }


}
