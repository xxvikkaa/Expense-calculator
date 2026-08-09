let allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];

export function getExpenses(){
    let data = localStorage.getItem('expenses');
    if(data){
        return JSON.parse(data);
    }
    return [];
}

export function saveExpenses(){
    localStorage.setItem('expenses', JSON.stringify(allExpenses));
}

export function addExpenses(newExpense){
    allExpenses.push(newExpense);
    saveExpenses();
}

export function deleteExpenses(id){
    allExpenses=allExpenses.filter(e=>e.id!=id);
    saveExpenses();
}

export function changeExpenses(updateExpense){
    for(let i=0;i<allExpenses.length;i++){
        if(allExpenses[i].id === updateExpense.id){
            allExpenses[i] = updateExpense;
        }
    }
    saveExpenses();
}