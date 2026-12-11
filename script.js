const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseItems = document.getElementById("expenseItems");
const totalAmount = document.getElementById("totalAmount");

// Load saved expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Display expenses
function displayExpenses() {
    expenseItems.innerHTML = "";

    if (expenses.length === 0) {
        expenseItems.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';
    }

    expenses.forEach((expense, index) => {
        const expenseItem = document.createElement("div");
        expenseItem.classList.add("expense-item");

        const details = document.createElement("div");
        details.classList.add("expense-details");

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const date = document.createElement("p");
        date.textContent = expense.date;

        details.appendChild(name);
        details.appendChild(date);

        const rightSection = document.createElement("div");
        rightSection.classList.add("expense-right");

        const amount = document.createElement("span");
        amount.classList.add("expense-amount");
        amount.textContent = formatCurrency(expense.amount);

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteExpense(index);
        });

        rightSection.appendChild(amount);
        rightSection.appendChild(deleteButton);

        expenseItem.appendChild(details);
        expenseItem.appendChild(rightSection);

        expenseItems.appendChild(expenseItem);
    });

    calculateTotal();
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Add new expense
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (name === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense name and amount.");
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        date: new Date().toLocaleDateString("en-IN")
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();
});

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();
}

// Calculate total
function calculateTotal() {
    const total = expenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    totalAmount.textContent = formatCurrency(total);
}

// Save expenses in local storage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Initial display
displayExpenses();
