import { getExpenses } from "./storage.js";

const isEnglish = window.location.pathname.includes('statisticEn');
const expenses = getExpenses();

const categories = {
    "🍔": 0,
    "🚗": 0,
    "🎬": 0,
    "💡": 0,
    "📦": 0
};

expenses.forEach(expense => {
    categories[expense.category] += Number(expense.sum);
});

const ctx = document.getElementById('pieChart');

const labels = isEnglish ? [
    'Food',
    'Transport',
    'Entertainment',
    'Utilities',
    'Other'
] : [
    'Еда',
    'Транспорт',
    'Развлечения',
    'Коммунальные',
    'Другое'
];

const expense = isEnglish ? 'Expenses' : 'Расходы';

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: labels,
        datasets: [{
            data: [
                categories["🍔"],
                categories["🚗"],
                categories["🎬"],
                categories["💡"],
                categories["📦"]
            ]
        }]
    }
});

const week = [0,0,0,0,0,0,0];


expenses.forEach(expense=>{
    const date = new Date(expense.date);
    const weekDay = date.getDay();

    week[weekDay]+=Number(expense.sum);
})

const ctx2 = document.getElementById('barChart');

const labels2 = isEnglish ? [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun'
] : [
    'Пн',
    'Вт',
    'Ср',
    'Чт',
    'Пт',
    'Сб',
    'Вс'
];

new Chart(ctx2, {
    type: 'bar',
    data: {
        labels: labels2,
        datasets: [{
            label: expense,
            data: week
        }]
    }
});