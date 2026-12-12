(() => {
  'use strict';
  const form = document.getElementById('start');
  const field = document.getElementById('nickname');
  field.value = '';
  field.addEventListener('input', () => field.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = field.value.normalize('NFC').trim().replace(/\s+/gu, ' ');
    if (!name || !/[\p{L}\p{N}]/u.test(name) || /[<>@]/.test(name)) {
      field.setCustomValidity('Enter a first name or nickname. Leave out your email address.');
      field.reportValidity();
      return;
    }
    const bank = window.practiceBank;
    const route = document.getElementById('path').value;
    const cards = route === 'foundation' ? bank.foundation : bank.routes[route].map(id => bank.review[id]);
    const profile = {name, id: crypto.randomUUID(), route, language: document.getElementById('language').value};
    field.value = '';
    const lesson = {cards, profile, className:'Year 8', mode:'practice', sessionId:'open-practice'};
    window.startCheckpointLesson(lesson, {hosted:true, initialClass:'Year 8', beginDirect:true, selfSelected:true});
  });
  // Do not restore one student's in-memory session to another via the back button.
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
})();
