// Simple billing logic + localStorage history
const form = document.getElementById('billForm');
const resultDiv = document.getElementById('result');
const historyTbody = document.querySelector('#history tbody');
const clearAllBtn = document.getElementById('clearAll');

function formatCurrency(v){
  return Number(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
}

function loadHistory(){
  const raw = localStorage.getItem('bills');
  return raw ? JSON.parse(raw) : [];
}

function saveHistory(list){
  localStorage.setItem('bills', JSON.stringify(list));
}

function renderHistory(){
  const list = loadHistory();
  historyTbody.innerHTML = '';
  list.forEach((item, idx)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.customer}</td>
      <td>${item.month||''}</td>
      <td>${formatCurrency(item.units)}</td>
      <td>${formatCurrency(item.rate)}</td>
      <td>${formatCurrency(item.amount)}</td>
      <td><button data-idx="${idx}">Delete</button></td>
    `;
    tr.querySelector('button').addEventListener('click', ()=>{
      const l = loadHistory();
      l.splice(idx,1);
      saveHistory(l);
      renderHistory();
    });
    historyTbody.appendChild(tr);
  });
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const customer = document.getElementById('customer').value.trim();
  const month = document.getElementById('month').value;
  const units = parseFloat(document.getElementById('units').value) || 0;
  const rate = parseFloat(document.getElementById('rate').value) || 0;
  const amount = units * rate;

  resultDiv.innerHTML = `<div class="card">Invoice for <strong>${customer||'—'}</strong>: <span class="result-amount">${formatCurrency(amount)}</span></div>`;

  const list = loadHistory();
  list.unshift({customer,month,units,rate,amount,created:Date.now()});
  saveHistory(list);
  renderHistory();
  form.reset();
});

clearAllBtn.addEventListener('click', ()=>{
  if(confirm('Clear all history?')){
    localStorage.removeItem('bills');
    renderHistory();
  }
});

// initial render
renderHistory();