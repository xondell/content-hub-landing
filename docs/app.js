'use strict';
const form = document.querySelector('#brief-form');
const dateInput = document.querySelector('#date');
const today = new Date();
dateInput.min = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('[data-format]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#format').value = button.dataset.format;
  document.querySelector('#booking').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  document.querySelector('#name').focus({preventScroll:true});
}));
form.addEventListener('submit',event => {
  event.preventDefault();
  if(!form.reportValidity()) return;
  const data = new FormData(form);
  const text = ['БРИФ — КОНТЕНТ-ХАБ 24/7','','Имя: '+data.get('name'),'Контакт: '+data.get('contact'),'Формат: '+data.get('format'),'Желаемая дата: '+(data.get('date')||'Обсудим'),'','Идея:',data.get('idea'),'','Это бриф для обсуждения, а не подтверждение бронирования.'].join('\n');
  const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='content-hub-brief.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  document.querySelector('#form-status').textContent='Бриф скачан. Передай его команде, чтобы обсудить съёмку. Бронирование ещё не оформлено.';
});

const financeForm = document.querySelector('#finance-form');
const number = value => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(value);
const decimal = value => new Intl.NumberFormat('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1}).format(value);
function updateFinance() {
  const values=Object.fromEntries(new FormData(financeForm));
  const hours=Number(values.hours), rate=Number(values.rate), subscriptions=Number(values.subscriptions), capex=Number(values.capex), opex=Number(values.opex);
  const revenue=hours*30*rate+subscriptions*1000;
  const profit=revenue*.93-opex;
  document.querySelector('#hours-value').textContent=hours+' ч/день · '+hours*30+' ч/мес.';
  document.querySelector('#rate-value').textContent=number(rate)+' MDL/час';
  document.querySelector('#subscriptions-value').textContent=subscriptions+' шт. · '+number(subscriptions*1000)+' MDL';
  document.querySelector('#capex-value').textContent=number(capex)+' MDL';
  document.querySelector('#opex-value').textContent=number(opex)+' MDL';
  document.querySelector('#calc-revenue').textContent=number(revenue)+' MDL';
  document.querySelector('#calc-profit').textContent=number(profit)+' MDL';
  document.querySelector('#calc-margin').textContent=revenue>0?decimal(profit/revenue*100)+'%':'—';
  document.querySelector('#calc-payback').textContent=profit>0?decimal(capex/profit)+' мес.':'Не окупается';
  document.querySelector('#calc-roi').textContent=capex>0?decimal(profit*12/capex*100)+'%':'—';
}
financeForm.addEventListener('submit',event=>event.preventDefault());
financeForm.addEventListener('input',updateFinance);
financeForm.addEventListener('reset',()=>setTimeout(updateFinance,0));
updateFinance();
