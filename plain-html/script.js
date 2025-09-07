const practice = document.getElementById('practice');
const message = document.getElementById('message');
document.getElementById('play').addEventListener('click', () => {
  const phrase = 'I apologize for the delay.';
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(phrase);
    u.lang = 'en-US';
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } else {
    alert('Speech synthesis not supported in this browser.');
  }
});
document.getElementById('submit').addEventListener('click', () => {
  const val = practice.value.trim();
  if (!val) { message.textContent = 'Please write your response.'; return; }
  if (val.toLowerCase().includes('apolog')) {
    message.textContent = 'Nice! You used one of the key expressions.';
  } else {
    message.textContent = 'Try to include one of the expressions from the cards above.';
  }
});
