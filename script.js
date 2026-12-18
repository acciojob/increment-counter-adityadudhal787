//your JS code here. If required.
const counter = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');

incrementBtn.addEventListener('click', () => {
  const currentValue = Number(counter.textContent);
  alert(currentValue);
  counter.textContent = currentValue + 1;
});