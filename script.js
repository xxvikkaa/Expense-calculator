import { saveExpenses, getExpenses, addExpenses, deleteExpenses, changeExpenses } from "./storage.js";

const addButt = document.getElementById('addButton');
const addForm = document.getElementById('formAdd');
const input1 = document.getElementById('inputN');
const input2 = document.getElementById('inputD');
const category = document.getElementById('category');
const filter = document.getElementById('filter');
const form = document.getElementById('rasxod');
const saveButt = document.getElementById('save');
const dateFrom = document.getElementById('dateFrom');
const dateTo = document.getElementById('dateTo');
const summaAll = document.getElementById('summaAll');
const cancel = document.getElementById('cancelChange');

const budgetForm = document.getElementById('budget');
const budgetInput = document.getElementById('budgetInput');
const saveBudget = document.getElementById('saveBudget');
const budgetWarning = document.getElementById('budgetWarning');
const budgetInputForm = document.getElementById('budgetInputForm');
const budgetCard = document.getElementById('budgetCard');
const exportCSV = document.getElementById('exportCSV');

const isEnglish = window.location.pathname.includes('indexEn');

const expenses = getExpenses();

let editingId = null;

expenses.forEach(expense => {
    render(expense.sum, expense.date, expense.category, expense.id);
});
monthSum();

cancel.addEventListener('click', (e) => {
    e.preventDefault();
    addForm.classList.add('hidden');
})

addButt.addEventListener('click', () => {
    if (isEnglish) {
        saveButt.textContent = 'Save';
    } else {
        saveButt.textContent = 'Сохранить';
    }

    addForm.classList.remove('hidden');
    input1.value = '';
    input2.value = '';
    category.value = '🍔';
})

filter.addEventListener('change', filtration);
dateFrom.addEventListener('change', filtration);
dateTo.addEventListener('change', filtration);

function filtration() {
    const filterInput = filter.value;
    const startDate = dateFrom.value;
    const endDate = dateTo.value;

    form.innerHTML = '';

    const expenses = getExpenses();

    expenses.forEach(expense => {
        if ((filterInput === 'all' || expense.category === filterInput) &&
            (startDate === '' || expense.date >= startDate) &&
            (endDate === '' || expense.date <= endDate)) {
            render(
                expense.sum,
                expense.date,
                expense.category,
                expense.id
            );
        }
    })
}

function monthSum() {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getYear();


    let sum = 0;
    const expenses = getExpenses();
    expenses.forEach(expense => {
        const expensesDate = new Date(expense.date);
        if (expensesDate.getMonth() === currentMonth && expensesDate.getYear() === currentYear) {
            sum += Number(expense.sum);
        }
    })

    summaAll.innerHTML = '';

    const sumDiv = document.createElement('div');
    sumDiv.className = 'sumMonth';
    if (isEnglish) {
        sumDiv.textContent = `Expenses for the current month: ${sum}`;
    } else {
        sumDiv.textContent = `Расходы за текущий месяц: ${sum}`;
    }

    summaAll.appendChild(sumDiv);

    return sum;

}

function updateBudget() {
    const savedBudget = localStorage.getItem('budget');

    if (savedBudget) {
        budgetInput.value = savedBudget;
        saveBudget.click();
    }
}


saveBudget.addEventListener('click', (e) => {
    e.preventDefault();
    budgetInputForm.classList.add('hidden');
    budgetCard.innerHTML = '';

    const mounthBudget = budgetInput.value;
    const sum = monthSum();
    localStorage.setItem('budget', mounthBudget);

    const cardBudget = document.createElement('div');
    cardBudget.className = 'cardBudget';

    const budgett = document.createElement('span');
    budgett.className = 'budgett';
    if (isEnglish) {
        budgett.textContent = `Budget: ${mounthBudget} BYN `;
    } else {
        budgett.textContent = `Бюджет: ${mounthBudget} BYN `;
    }

    cardBudget.appendChild(budgett);

    if (Number(mounthBudget) >= sum) {

        const left = Number(mounthBudget) - sum;
        const ostatok = document.createElement('span');
        ostatok.className = 'ostatok';
        if (isEnglish) {
            ostatok.textContent = `Left: ${left} BYN`;
        } else {
            ostatok.textContent = `Осталось: ${left} BYN`;
        }
        cardBudget.appendChild(ostatok);

    } else {
        const redBudget = document.createElement('span');
        redBudget.className = 'redBudget';
        if (isEnglish) {
            redBudget.textContent = 'Budget exceeded!';
        } else {
            redBudget.textContent = 'Бюджет превышен!';
        }

        cardBudget.appendChild(redBudget);
    }

    const changeBudget = document.createElement('button');
    changeBudget.className = 'changeBudget';
    if (isEnglish) {
        changeBudget.textContent = 'Change budget';
    } else {
        changeBudget.textContent = 'Изменить бюджет';
    }
    cardBudget.appendChild(changeBudget);

    changeBudget.addEventListener('click', (e) => {
        budgetInputForm.classList.remove('hidden');
        budgetInput.value = '';
        budgetInput.focus();
    })
    budgetCard.appendChild(cardBudget);


})

const savedBudget = localStorage.getItem('budget');

if (savedBudget) {
    budgetInput.value = savedBudget;
    saveBudget.click();
}


saveButt.addEventListener('click', (e) => {
    e.preventDefault();
    const vvod1 = input1.value.trim();
    const vvod2 = input2.value.trim();
    const vvod3 = category.value;

    if (vvod1 === '') {
        if (isEnglish) {
            alert('Enter the amount');
        } else {
            alert('Введите сумму расхода');
        }
        return;
    }
    if (Number(vvod1) <= 0) {
        if (isEnglish) {
            alert('Enter an amount greater than zero');
        } else {
            alert('Сумма должна быть больше нуля');
        }
        return;
    }

    if (vvod2 === '') {
        if (isEnglish) {
            alert('Enter the expense date')
        } else {
            alert('Введите дату расхода');
        }
        return;
    }

    if (editingId === null) {
        const newExpense = {
            id: Math.round(Date.now() + Math.random()),
            sum: vvod1,
            date: vvod2,
            category: vvod3
        }
        addExpenses(newExpense);
    } else {
        const updatedExpense = {
            id: editingId,
            sum: vvod1,
            date: vvod2,
            category: vvod3
        }
        changeExpenses(updatedExpense);
    }

    editingId = null;


    form.innerHTML = "";

    getExpenses().forEach(expense => {
        render(
            expense.sum,
            expense.date,
            expense.category,
            expense.id
        );
    });
    monthSum();
    updateBudget();
    addForm.classList.add('hidden');
})

function render(sum, dateE, categor, id) {

    const info = document.createElement('div');
    info.className = 'info';

    const summa = document.createElement('span');
    summa.className = 'summa';
    summa.textContent = `${sum} BYN`;

    const categ = document.createElement('span');
    categ.className = 'caleg';
    categ.textContent = `${categor}`;

    const date = document.createElement('span');
    date.className = 'date';
    date.textContent = `${dateE}`;

    const noBut = document.createElement('button');
    noBut.className = 'delete-btn';
    noBut.dataset.id = id;

    noBut.title = 'Удалить расход';
    noBut.textContent = '✕';

    const changeBut = document.createElement('button');
    changeBut.className = 'change-btn';
    changeBut.ariaLabel = 'Изменить';
    if (isEnglish) {
        changeBut.title = 'Change';
    } else {
        changeBut.title = 'Изменить'
    };
    changeBut.dataset.id = id;
    changeBut.textContent = '📝';

    form.appendChild(info);
    info.appendChild(summa);
    info.appendChild(categ);
    info.appendChild(date);
    info.appendChild(changeBut);
    info.appendChild(noBut);

    noBut.addEventListener('click', (e) => {
        e.preventDefault();
        deleteExpenses(id);
        info.remove();

        monthSum();
        updateBudget();
    })

    changeBut.addEventListener('click', (e) => {
        e.preventDefault();
        addForm.classList.remove('hidden');
        if (isEnglish) {
            saveButt.textContent = 'Save changes';
        } else {
            saveButt.textContent = 'Сохранить изменения';
        }

        editingId = id;

        input1.value = sum;
        input2.value = dateE;
        category.value = categor;
        monthSum();
        updateBudget();
    })
}

exportCSV.addEventListener('click', () => {

    const expenses = getExpenses();

    let csv = 'Сумма,Категория,Дата\n';

    expenses.forEach(expense => {
        csv += `${expense.sum},${expense.category},${expense.date}\n`;
    });

    const blob = new Blob(['\ufeff' + csv], {
        type: 'text/csv;charset=utf-8;'
    });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'expenses.csv';

    link.click();
});



