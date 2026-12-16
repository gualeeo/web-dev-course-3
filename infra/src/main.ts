import {
  SavedUser,
  checkEmail,
  checkName,
  checkPass,
  isEmailTaken,
} from './validation';

const form = document.getElementById('register-form') as HTMLFormElement;
const nameInput = document.getElementById('username') as HTMLInputElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const passInput = document.getElementById('password') as HTMLInputElement;
const agreeBox = document.getElementById('agree') as HTMLInputElement;

const nameError = document.getElementById('name-error') as HTMLSpanElement;
const emailError = document.getElementById('email-error') as HTMLSpanElement;
const passError = document.getElementById('password-error') as HTMLSpanElement;
const statusBox = document.getElementById('status') as HTMLDivElement;

const rawSaved = localStorage.getItem('registered_user');
if (rawSaved) {
  const savedUser: SavedUser = JSON.parse(rawSaved);
  nameInput.value = savedUser.name;
  emailInput.value = savedUser.email;
}

function showStatus(text: string, type: 'success' | 'fail'): void {
  statusBox.textContent = text;
  statusBox.className = `status ${type}`;
}

form.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();
  statusBox.className = 'status';
  [nameInput, emailInput, passInput].forEach((el) =>
    el.classList.remove('invalid')
  );

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const pass = passInput.value;

  const isNameOk = checkName(name);
  const isEmailOk = checkEmail(email);
  const isPassOk = checkPass(pass);

  nameError.textContent = isNameOk ? '' : 'Введите имя (от 2 символов)';
  emailError.textContent = isEmailOk ? '' : 'Введите корректный email';
  passError.textContent = isPassOk ? '' : 'Пароль от 6 символов';

  if (!isNameOk) nameInput.classList.add('invalid');
  if (!isEmailOk) emailInput.classList.add('invalid');
  if (!isPassOk) passInput.classList.add('invalid');

  if (!isNameOk || !isEmailOk || !isPassOk) {
    return;
  }

  if (isEmailTaken(email)) {
    showStatus('Этот email уже занят', 'fail');
    emailInput.classList.add('invalid');
    return;
  }

  if (agreeBox.checked) {
    const userToSave: SavedUser = { name, email };
    localStorage.setItem('registered_user', JSON.stringify(userToSave));
  } else {
    localStorage.removeItem('registered_user');
  }

  showStatus(`Аккаунт для ${name} (${email}) успешно создан!`, 'success');
  passInput.value = '';
});
