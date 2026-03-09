require('dotenv').config();
const os = require('os');

function printOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память (в байтах):', os.freemem());
  console.log('Главная директория пользователя:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

printOSInfo();


function isFreeMemoryAbove4GB() {
  const freeMemGB = os.freemem() / (1024 ** 3);
  return freeMemGB > 4;
}

console.log('Свободной памяти больше 4 ГБ?', isFreeMemoryAbove4GB());


function restrictedOSInfo() {
  if (process.env.MODE === 'admin') {
    printOSInfo();
  } else {
    console.log('Доступ запрещён: режим пользователя');
  }
}

restrictedOSInfo();