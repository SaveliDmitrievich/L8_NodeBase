const { sortStringsIgnoreSpaces } = require('./modules/sortUtils');
const { loadData } = require('./modules/dataLoader');
const fsModule = require('./modules/fileSystem');
const path = require('path');

async function main() {
  console.log('Загрузка пользователей...');
  const result = await loadData('https://jsonplaceholder.typicode.com/users');
  if (result.error) {
    console.error('Ошибка загрузки:', result.error);
    return;
  }
  const users = result.data;
  console.log(`Загружено ${users.length} пользователей`);

  const names = users.map(user => user.name);
  const sortedNames = sortStringsIgnoreSpaces(names);
  console.log('Отсортированные имена:', sortedNames);

  const usersDir = path.join(__dirname, 'users');
  fsModule.createDirSync(usersDir);

  const namesFile = path.join(usersDir, 'names.txt');
  const emailsFile = path.join(usersDir, 'emails.txt');

  fsModule.writeFileSync(namesFile, users.map(u => u.name).join('\n'));
  fsModule.writeFileSync(emailsFile, users.map(u => u.email).join('\n'));

  console.log('Файлы успешно созданы');
}

main();