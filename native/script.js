const TAKEN_EMAIL = 'admin@mail.ru';

const form = document.getElementById('register-form');
const nameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const agreeBox = document.getElementById('agree');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passError = document.getElementById('password-error');
const statusBox = document.getElementById('status');

const savedUser = JSON.parse(localStorage.getItem('registered_user') || 'null');
if (savedUser) {
  nameInput.value = savedUser.name;
  emailInput.value = savedUser.email;
}

const checkName = (val) => val.trim().length >= 2;
const checkEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
const checkPass = (val) => val.length >= 6;

function showStatus(text, type) {
  statusBox.textContent = text;
  statusBox.className = `status ${type}`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  statusBox.className = 'status';
  [nameInput, emailInput, passInput].forEach((el) => el.classList.remove('invalid'));

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const pass = passInput.value;

  const isNameOk = checkName(name);
  const isEmailOk = checkEmail(email);
  const isPassOk = checkPass(pass);

  nameError.textContent = isNameOk ? '' : 'Введите имя (от 2 символов)';
  emailError.textContent = isEmailOk ? '' : 'Введите корректный email';
  passError.textContent = isPassOk ? '' : 'Пароль от 6 символов';

  if (!isNameOk) {
    nameInput.classList.add('invalid');
  }

  if (!isEmailOk) {
    emailInput.classList.add('invalid');
  }

  if (!isPassOk) {
    passInput.classList.add('invalid');
  }

  if (!isNameOk || !isEmailOk || !isPassOk) {
    return;
  }

  if (email.toLowerCase() === TAKEN_EMAIL) {
    showStatus('Этот email уже занят', 'fail');
    emailInput.classList.add('invalid');
    return;
  }

  if (agreeBox.checked) {
    localStorage.setItem('registered_user', JSON.stringify({ name, email }));
  }
  else {
    localStorage.removeItem('registered_user');
  }

  showStatus(`Аккаунт для ${name} (${email}) успешно создан!`, 'success');
  passInput.value = '';
});
