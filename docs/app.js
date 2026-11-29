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
