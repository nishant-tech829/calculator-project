const display = document.querySelector('input[name="display"]');
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const val = button.value;

    if (val === 'AC') {
      display.value = '';
    } else if (val === 'DE') {
      display.value = display.value.slice(0, -1);
    } else if (val === '=') {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += val;
    }
  });
});