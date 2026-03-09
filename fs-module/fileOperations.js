const fs = require('fs');
const path = require('path');

//запись
function writeFileAsync(filePath, data, callback) {
  fs.writeFile(filePath, data, 'utf8', (err) => {
    if (err) console.error('Ошибка записи:', err);
    else console.log('Файл успешно записан асинхронно');
    if (callback) callback(err);
  });
}

function writeFileSync(filePath, data) {
  try {
    fs.writeFileSync(filePath, data, 'utf8');
    console.log('Файл успешно записан синхронно');
  } catch (err) {
    console.error('Ошибка записи:', err);
  }
}

// --------------------

//чтение
function readFileAsync(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) console.error('Ошибка чтения:', err);
    else console.log('Содержимое (асинхронно):', data);
    if (callback) callback(err, data);
  });
}

function readFileSync(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    console.log('Содержимое (синхронно):', data);
    return data;
  } catch (err) {
    console.error('Ошибка чтения:', err);
  }
}

// --------------------

//изменение информации
function updateFileAsync(filePath, newData, callback) {
  writeFileAsync(filePath, newData, callback);
}

function updateFileSync(filePath, newData) {
  writeFileSync(filePath, newData);
}

// --------------------

//удаление файла
function deleteFileAsync(filePath, callback) {
  fs.unlink(filePath, (err) => {
    if (err) console.error('Ошибка удаления:', err);
    else console.log('Файл удалён асинхронно');
    if (callback) callback(err);
  });
}

function deleteFileSync(filePath) {
  try {
    fs.unlinkSync(filePath);
    console.log('Файл удалён синхронно');
  } catch (err) {
    console.error('Ошибка удаления:', err);
  }
}

// --------------------

//удаление шума
function removeNoiseAsync(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка чтения:', err);
      if (callback) callback(err);
      return;
    }
    const cleaned = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFile(filePath, cleaned, 'utf8', (err) => {
      if (err) console.error('Ошибка записи:', err);
      else console.log('Шум удалён асинхронно');
      if (callback) callback(err);
    });
  });
}

function removeNoiseSync(filePath) {
  try {
    let data = fs.readFileSync(filePath, 'utf8');
    data = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFileSync(filePath, data, 'utf8');
    console.log('Шум удалён синхронно');
  } catch (err) {
    console.error('Ошибка:', err);
  }
}

// --------------------

//копирование файла
function copyFileAsync(src, dest, callback) {
  fs.readFile(src, 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка чтения исходного файла:', err);
      if (callback) callback(err);
      return;
    }
    fs.writeFile(dest, data, 'utf8', (err) => {
      if (err) console.error('Ошибка записи в целевой файл:', err);
      else console.log('Файл скопирован асинхронно');
      if (callback) callback(err);
    });
  });
}

function copyFileSync(src, dest) {
  try {
    const data = fs.readFileSync(src, 'utf8');
    fs.writeFileSync(dest, data, 'utf8');
    console.log('Файл скопирован синхронно');
  } catch (err) {
    console.error('Ошибка копирования:', err);
  }
}

// --------------------

//создание папки
function createDirAsync(dirPath, callback) {
  fs.mkdir(dirPath, { recursive: true }, (err) => {
    if (err) console.error('Ошибка создания папки:', err);
    else console.log('Папка создана асинхронно');
    if (callback) callback(err);
  });
}

function createDirSync(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log('Папка создана синхронно');
  } catch (err) {
    console.error('Ошибка создания папки:', err);
  }
}

// --------------------

//удаление папки
function removeDirAsync(dirPath, callback) {
  fs.rm(dirPath, { recursive: true, force: true }, (err) => {
    if (err) console.error('Ошибка удаления папки:', err);
    else console.log('Папка удалена асинхронно');
    if (callback) callback(err);
  });
}

function removeDirSync(dirPath) {
  try {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log('Папка удалена синхронно');
  } catch (err) {
    console.error('Ошибка удаления папки:', err);
  }
}

// --------------------

//вывод пути ко всем файлам в проекте
function getAllFiles(dirPath, excluded = ['node_modules', '.git', '.env'], fileList = []) {
  const files = fs.readdirSync(dirPath);
  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (!excluded.includes(file)) {
        getAllFiles(fullPath, excluded, fileList);
      }
    } else {
      fileList.push(fullPath);
    }
  });
  return fileList;
}

console.log('Все файлы проекта:');
getAllFiles(__dirname, ['node_modules', '.git', '.env']).forEach(f => console.log(f));

// --------------------

//удаление всех файлов и папок, кроме служебных
function cleanProject(rootPath, excluded = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json']) {
  const items = fs.readdirSync(rootPath);
  items.forEach(item => {
    const fullPath = path.join(rootPath, item);
    if (excluded.includes(item)) return;
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
      console.log(`Удалена папка: ${fullPath}`);
    } else {
      fs.unlinkSync(fullPath);
      console.log(`Удалён файл: ${fullPath}`);
    }
  });
}

// Пример
// cleanProject(__dirname);