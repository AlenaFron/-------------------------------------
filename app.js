// Получаем язык пользователя (например, из переменной или настроек браузера)
const userLanguage = 'de'; // Попробуйте поменять на 'ru' или 'en'

switch (userLanguage.toLowerCase()) {
    case 'ru':
        console.log('Привет!');
        break;
    case 'en':
        console.log('Hello!');
        break;
    case 'de':
        console.log('Guten Tag!');
        break;
    default:
        console.log('Language not supported. Hello anyway!');
}