// DOM Elements
const loginContainer = document.getElementById('login-container');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const phoneNumberInput = document.getElementById('phone-number');
const userDisplay = document.getElementById('user-display');
const logoutBtn = document.getElementById('logout-btn');

const expenseForm = document.getElementById('expense-form');
const expenseTitle = document.getElementById('expense-title');
const expenseAmount = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalAmountSpan = document.getElementById('total-amount');

const noteForm = document.getElementById('note-form');
const noteTitle = document.getElementById('note-title');
const noteContent = document.getElementById('note-content');
const notesContainer = document.getElementById('notes-container');

let currentPhone = "";

// --- LOGIN LOGIC ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = phoneNumberInput.value.trim();
    
    if(phone.length === 10) {
        currentPhone = phone;
        loginUser(phone);
    } else {
        alert("Kripya sahi 10-digit number daalein!");
    }
});

function loginUser(phone) {
    loginContainer.classList.add('hidden');
    dashboard.classList.remove('hidden');
    userDisplay.innerText = phone;
    
    // User ka purana data load karein
    loadExpenses();
    loadNotes();
}

logoutBtn.addEventListener('click', () => {
    dashboard.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    phoneNumberInput.value = "";
    currentPhone = "";
});


// --- HISAB-KITAB (EXPENSE) LOGIC ---
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const item = {
        id: Date.now(),
        title: expenseTitle.value,
        amount: parseFloat(expenseAmount.value)
    };

    let expenses = JSON.parse(localStorage.getItem(`expenses_${currentPhone}`)) || [];
    expenses.push(item);
    localStorage.setItem(`expenses_${currentPhone}`, JSON.stringify(expenses));

    expenseForm.reset();
    loadExpenses();
});

function loadExpenses() {
    expenseList.innerHTML = "";
    let expenses = JSON.parse(localStorage.getItem(`expenses_${currentPhone}`)) || [];
    let total = 0;

    expenses.forEach(exp => {
        total += exp.amount;
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${exp.title}</strong> - ₹${exp.amount}</span>
            <button class="delete-btn" onclick="deleteExpense(${exp.id})">X</button>
        `;
        expenseList.appendChild(li);
    });

    totalAmountSpan.innerText = total;
}

window.deleteExpense = function(id) {
    let expenses = JSON.parse(localStorage.getItem(`expenses_${currentPhone}`)) || [];
    expenses = expenses.filter(exp => exp.id !== id);
    localStorage.setItem(`expenses_${currentPhone}`, JSON.stringify(expenses));
    loadExpenses();
};


// --- NOTES LOGIC ---
noteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const note = {
        id: Date.now(),
        title: noteTitle.value,
        content: noteContent.value
    };

    let notes = JSON.parse(localStorage.getItem(`notes_${currentPhone}`)) || [];
    notes.push(note);
    localStorage.setItem(`notes_${currentPhone}`, JSON.stringify(notes));

    noteForm.reset();
    loadNotes();
});

function loadNotes() {
    notesContainer.innerHTML = "";
    let notes = JSON.parse(localStorage.getItem(`notes_${currentPhone}`)) || [];

    notes.forEach(nt => {
        const div = document.createElement('div');
        div.className = "note-item";
        div.innerHTML = `
            <div style="width: 100%; display: flex; justify-content: space-between;">
                <h4>📌 ${nt.title}</h4>
                <button class="delete-btn" onclick="deleteNote(${nt.id})">Delete</button>
            </div>
            <p style="margin-top: 5px; color: #bbb;">${nt.content}</p>
        `;
        notesContainer.appendChild(div);
    });
}

window.deleteNote = function(id) {
    let notes = JSON.parse(localStorage.getItem(`notes_${currentPhone}`)) || [];
    notes = notes.filter(nt => nt.id !== id);
    localStorage.setItem(`notes_${currentPhone}`, JSON.stringify(notes));
    loadNotes();
};