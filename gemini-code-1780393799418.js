let data = JSON.parse(localStorage.getItem('finData')) || {};
const months = Array.from({length: 12}, (_, i) => `${i+1}月`);
let currentMonth = new Date().getMonth();

const init = () => {
    const select = document.getElementById('monthSelect');
    months.forEach((m, i) => {
        let opt = document.createElement('option');
        opt.value = i; opt.innerText = m;
        select.appendChild(opt);
    });
    select.value = currentMonth;
    
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', updateData);
    });
    
    render();
};

const updateData = () => {
    let monthData = { income: document.getElementById('incomeInput').value };
    document.querySelectorAll('#expensesForm input').forEach(i => {
        monthData[i.dataset.key] = i.value;
    });
    data[currentMonth] = monthData;
    localStorage.setItem('finData', JSON.stringify(data));
    calculate();
};

const calculate = () => {
    const m = data[currentMonth] || {};
    const income = parseFloat(m.income) || 0;
    const expenses = Object.keys(m).filter(k => k !== 'income').reduce((acc, k) => acc + (parseFloat(m[k]) || 0), 0);
    document.getElementById('totalBalance').innerText = `$${income - expenses}`;
};

const render = () => {
    const m = data[currentMonth] || {};
    document.getElementById('incomeInput').value = m.income || '';
    document.querySelectorAll('#expensesForm input').forEach(i => {
        i.value = m[i.dataset.key] || '';
    });
    calculate();
};

document.getElementById('monthSelect').addEventListener('change', (e) => {
    currentMonth = e.target.value;
    render();
});

init();