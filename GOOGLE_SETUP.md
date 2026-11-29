// Инструкция для подключения Google Таблицы:
// 1. Создайте новую таблицу на https://sheets.google.com
// 2. В верхнем меню нажмите «Расширения» -> «Apps Script»
// 3. Удалите весь стандартный код и вставьте этот код:

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Если таблица пустая, добавляем заголовки
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Дата и время', 'Имя и фамилия', 'Присутствие', 'Количество гостей', 'Напитки', 'Пожелания']);
  }
  
  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = { name: e.parameter.name || 'Не указано', attending: e.parameter.attending || '' };
  }
  
  sheet.appendRow([
    new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' }),
    data.name || '',
    data.attending === 'yes' ? 'Да, с радостью' : 'Не сможет',
    data.count || '1',
    Array.isArray(data.drinks) ? data.drinks.join(', ') : (data.drinks || '-'),
    data.note || '-'
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
    .setMimeType(ContentService.MimeType.JSON);
}

// 4. В правом верхнем углу нажмите «Начать развертывание» (Deploy) -> «Новое развертывание» (New deployment).
// 5. Выберите тип: «Веб-приложение» (Web app).
// 6. Описание: «Свадьба» (необязательно).
// 7. Выполнять от имени: «Я» (Me).
// 8. У кого есть доступ: «Все» (Anyone) — ВАЖНО!
// 9. Нажмите «Развернуть» (Deploy), разрешите доступ аккаунту Google.
// 10. Скопируйте полученный «URL веб-приложения» и вставьте его в переменную `GOOGLE_SCRIPT_URL` в файле index.html.
