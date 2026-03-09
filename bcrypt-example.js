const bcrypt = require('bcrypt');
const saltRounds = 10;

async function hashPasswords() {
  const passwords = [
    'password1', 'password2', 'password3', 'password4', 'password5',
    'password6', 'password7', 'password8', 'password9', 'password10',
    'password11', 'password12', 'password13'
  ];

  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], saltRounds);
    const end = Date.now();
    console.log(`Пароль ${i+1} зашифрован за ${end - start} мс`);
  }
  console.log('Все пароли обработаны. Время зависит от сложности соли и производительносьи системы');
}

hashPasswords();