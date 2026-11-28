const form = document.getElementById('expenseForm');
const tableBody = document.querySelector('#expenseTable tbody');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('date').value;
    const paymentMethod = document.getElementById('paymentMethod').value;

    const data = {
        category,
        description,
        amount,
        date,
        paymentMethod
    };

    fetch('http://localhost:8080/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) throw new Error("Failed to add expense");
        return response.json();
    })
    .then(() => {
        form.reset();
        alert("Expense saved!");
        fetchExpenses(); // Reload from backend so View/Edit/Delete are always present
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Failed to save expense.");
    });
});

function addExpense(expense) {
    fetch('http://localhost:8080/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
    })
    .then(response => response.json())
    .then(savedExpense => {
        expenses.push(savedExpense);
        renderExpenses();
    })
    .catch(error => console.error('Error adding expense:', error));
}

function viewExpense(id) {
    fetch(`http://localhost:8080/api/expenses/${id}`)
        .then(res => res.json())
        .then(exp => {
            alert(`Category: ${exp.category}\nDescription: ${exp.description}\nAmount: ₹${exp.amount}\nDate: ${exp.date}\nPayment: ${exp.paymentMethod}`);
        })
        .catch(err => console.error("Error viewing expense:", err));
}

function editExpense(id) {
    alert("Edit functionality not implemented yet.");
}

function deleteExpense(id) {
    if (confirm("Are you sure you want to delete this expense?")) {
        fetch(`http://localhost:8080/api/expenses/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to delete expense");
            }
            // Remove from DOM after successful delete
            document.querySelector(`button[onclick="deleteExpense(${id})"]`)
                .closest('tr').remove();
            alert("Expense deleted successfully!");
        })
        .catch(error => console.error("Error deleting expense:", error));
    }
}


function fetchExpenses() {
    fetch('http://localhost:8080/api/expenses')
        .then(response => response.json())
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach(expense => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${expense.category}</td>
                    <td>${expense.description || ""}</td>
                    <td>₹${expense.amount}</td>
                    <td>${expense.date}</td>
                    <td>${expense.paymentMethod || ""}</td>
                    <td>
                        <button onclick="viewExpense(${expense.id})">View</button>
                        <button onclick="editExpense(${expense.id})">Edit</button>
                        <button onclick="deleteExpense(${expense.id})">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching expenses:", error));
}

window.addEventListener("DOMContentLoaded", function () {
    fetchExpenses();
});
