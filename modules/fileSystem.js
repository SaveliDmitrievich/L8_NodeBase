const fs = require('fs');
const path = require('path');

// ========== АСИНХРОННЫЕ ФУНКЦИИ ==========

// Запись в файл
function writeFileAsync(filePath, data, callback) {
  fs.writeFile(filePath, data, 'utf8', (err) => {
    if (err) console.error('Ошибка записи (async):', err);
    else console.log('Файл успешно записан асинхронно');
    if (callback) callback(err);
  });
}

// Чтение из файла
function readFileAsync(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) console.error('Ошибка чтения (async):', err);
    else console.log('Содержимое (async):', data);
    if (callback) callback(err, data);
  });
}

// Изменение файла
function updateFileAsync(filePath, newData, callback) {
  writeFileAsync(filePath, newData, callback);
}

// Удаление файла
function deleteFileAsync(filePath, callback) {
  fs.unlink(filePath, (err) => {
    if (err) console.error('Ошибка удаления (async):', err);
    else console.log('Файл удалён асинхронно');
    if (callback) callback(err);
  });
}

// Удаление шума
function removeNoiseAsync(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка чтения (async):', err);
      if (callback) callback(err);
      return;
    }
    const cleaned = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFile(filePath, cleaned, 'utf8', (err) => {
      if (err) console.error('Ошибка записи (async):', err);
      else console.log('Шум удалён асинхронно');
      if (callback) callback(err);
    });
  });
}

// Копирование файла
function copyFileAsync(src, dest, callback) {
  fs.readFile(src, 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка чтения исходного файла (async):', err);
      if (callback) callback(err);
      return;
    }
    fs.writeFile(dest, data, 'utf8', (err) => {
      if (err) console.error('Ошибка записи в целевой файл (async):', err);
      else console.log('Файл скопирован асинхронно');
      if (callback) callback(err);
    });
  });
}

// Создание папки
function createDirAsync(dirPath, callback) {
  fs.mkdir(dirPath, { recursive: true }, (err) => {
    if (err) console.error('Ошибка создания папки (async):', err);
    else console.log('Папка создана асинхронно');
    if (callback) callback(err);
  });
}

// Удаление папки
function removeDirAsync(dirPath, callback) {
  fs.rm(dirPath, { recursive: true, force: true }, (err) => {
    if (err) console.error('Ошибка удаления папки (async):', err);
    else console.log('Папка удалена асинхронно');
    if (callback) callback(err);
  });
}

// ========== СИНХРОННЫЕ ФУНКЦИИ ==========

// Запись в файл
function writeFileSync(filePath, data) {
  try {
    fs.writeFileSync(filePath, data, 'utf8');
    console.log('Файл успешно записан синхронно');
  } catch (err) {
    console.error('Ошибка записи (sync):', err);
  }
}

// Чтение из файла
function readFileSync(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    console.log('Содержимое (sync):', data);
    return data;
  } catch (err) {
    console.error('Ошибка чтения (sync):', err);
    return null;
  }
}

// Изменение файла
function updateFileSync(filePath, newData) {
  writeFileSync(filePath, newData);
}

// Удаление файла
function deleteFileSync(filePath) {
  try {
    fs.unlinkSync(filePath);
    console.log('Файл удалён синхронно');
  } catch (err) {
    console.error('Ошибка удаления (sync):', err);
  }
}

// Удаление шума
function removeNoiseSync(filePath) {
  try {
    let data = fs.readFileSync(filePath, 'utf8');
    data = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFileSync(filePath, data, 'utf8');
    console.log('Шум удалён синхронно');
  } catch (err) {
    console.error('Ошибка удаления шума (sync):', err);
  }
}

// Копирование файла
function copyFileSync(src, dest) {
  try {
    const data = fs.readFileSync(src, 'utf8');
    fs.writeFileSync(dest, data, 'utf8');
    console.log('Файл скопирован синхронно');
  } catch (err) {
    console.error('Ошибка копирования (sync):', err);
  }
}

// Создание папки
function createDirSync(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log('Папка создана синхронно');
  } catch (err) {
    console.error('Ошибка создания папки (sync):', err);
  }
}

// Удаление папки
function removeDirSync(dirPath) {
  try {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log('Папка удалена синхронно');
  } catch (err) {
    console.error('Ошибка удаления папки (sync):', err);
  }
}

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========

// Получить список всех файлов в проекте (исключая служебные)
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

// Очистка проекта от всех файлов и папок, кроме служебных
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

// ========== ЭКСПОРТ ==========

module.exports = {
  writeFileAsync,
  writeFileSync,
  readFileAsync,
  readFileSync,
  updateFileAsync,
  updateFileSync,
  deleteFileAsync,
  deleteFileSync,
  removeNoiseAsync,
  removeNoiseSync,
  copyFileAsync,
  copyFileSync,
  createDirAsync,
  createDirSync,
  removeDirAsync,
  removeDirSync,
  getAllFiles,
  cleanProject
};