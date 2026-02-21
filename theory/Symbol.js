// Символьные классы

// \d - любая цифра
// \w - любая латинская буква, цифра и _
// \s - пробел, Tab и перенос строки
// \D - любой символ, кроме \d
// \W - любой символ, кроме \d
// \S - любой символ, кроме \d
// . - вообще любой символ кроме \n

const phone = ' 8 (017) 444 - 55 - 66 '
console.log(phone.match(/\d/g)).join('') // 80174445566

////////////////////////////////////////////
// Якоря - сообщает о начале или конце строки
// ^ - начало строки
// $ - конец строки
// \b - граница слова

const date = '22 november 2016'
console.log(date.match(/\d\d/g)); // 22 19 87
console.log(date.match(/^\d\d/g)); // 22 
console.log(date.match(/\d\d$/g)); // 87
console.log(date.match(/\d\d\b/g)); // 22 87
console.log(date.match(/\b\d\d/g)); // 22 19 


/////////////////////////////////////////////
// Наборы и диапазоны
// в [] можно передавать набор букв
// в [а-я] можно пережать диапазон a-za-Z0-9
// если [а-я] поставить [^а-я], ^ - означает отрицание

const string = 'дедушка и девушка'

console.log(string.match(/де[дв]ушка/g));
console.log(string.match(/де[а-я]ушка/gi));

// в случае, если нужно получить такое слово де^ушка - экранируем символ ^ в \^

const string1 = 'де^ушка и девушка'
console.log(string1.match(/де[\^]ушка/g));

// но если использовать еще регулярные выражения, то используется двойное экранирование \\^ т.к. используются ""

const string2 = 'де^ушка и девушка'
const reg = new RegExp("де[\\^]ушка", "gi")
console.log(string2.match(reg));

////////////////////////////////////////////////
// Квантификаторы
// {2} - квантификаторы, либо диапазон чисел {2,3} или {2,} - от 2 до бесконечности или просто +
string = 'дедушка и девушка'
console.log(string.match(/[а-я]{2}[дв]{а-я}{4}/gi)); // дедушка и девушка
console.log(string.match(/[а-я]+[дв]{а-я}+/gi)); // дедушка и девушка
// или квантификатор {0,} - от 0 до бесконечности или *
string = 'душка и девушка'
console.log(string.match(/[а-я]{0,}[дв]{а-я}{4}/gi)); // душка и девушка
console.log(string.match(/[а-я]*[дв]{а-я}{4}/gi)); // душка и девушка
// {0,1} ? - квантификатор: либо 0, либо 1

///////////////////////////////////////////////////
// Скобочные группы

const string4 = 'google.com'
console.log(string.match(/[a-z]+\.[a-z]+/gi)); // google.com
console.log(string.match(/[\w]+\.[\w]+/gi)); // google.com

const string5 = 'google.com site.google.com'
// если так, то получится 
console.log(string.match(/[a-z]+\.[a-z]+/gi)); // google.com site.google - .com потеряли
console.log(string5.match(/([\w]+\.)+[\w]+/gi)); // google.com site.google.com


const email = 'test@google.com'
console.log(email.match(/\w+@([\w]+\.)+[\w]+/gi)); // test@google.com

const email2 = 'test-test.test@google.com'
console.log(email.match(/[\-\.\w]+@([\w]+\.)+[\w]+/gi)); // test-test.test@google.com
// или

const testEmail = (/([\-\.\w]+)(@)([\w]+\.)+([\w]+))/gi)
console.log(testEmail.test(email2)); // true 

///////////////////////////////////////////////////

const string6 = " Это мой test-test.test@google.com"
const result = string6.replace(testEmail, "email") // Это мой email

const result1 = string6.replace(testEmail, (str) => {
    return "email" + str // Это мой email test-test.test@google.com
})

const result2 = string6.replace(testEmail, (str, $1, $2, $3, $4, $5) => {
    console.log($1); // test-test.test@google.com
    console.log($2); // test-test.test смотреть по () в строке 87
    console.log($3); // @
    console.log($4);// google.
    console.log($5);// com
    return "email" + str // Это мой email test-test.test@google.com
    // return "email" + `${$2}${$3}${$4}${$5}` // Это мой email test-test.test@google.com
})