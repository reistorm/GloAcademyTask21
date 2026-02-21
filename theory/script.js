// регулярные выражения

const regexp1 = new RegExp('hello')
const regexp2 = /hello/

console.log(typeof regexp1); // object
console.log(typeof regexp2); // object

// Методы регулярных выражений
const str = "привет тебе, привет ему и вам привет"

console.log(regexp1.test(str)); // проверка на строку/символы
console.log(regexp1.exec(str)); // пробегает по строке и ищет совпадения - результат объект
console.log(regexp1.exec(str)); // если вызывать несколько раз, то 
// он запоминает последнее совпадение и ищет уже после него

// Флаги регулярных выражений
const regexp3 = new RegExp("hello", "g") // g - поиск глобальный всех компонентов
const regexp4 = new RegExp("hello", "i") // i - игнорирует регистр

let reg
let arr
reg = regexp1.exec(str)
while (reg) { // проверка на null. будем переопределять, пока не будет лежать Null
    console.log(reg);
    arr.push(reg[0])
    reg = regexp1.exec(str)
}


////////////////////////
console.log(/привет/gi.test(str)); // простой способ проверить строку на регулярные выражения
////////////////////////
// проверка адреса на наличие @
const email = "dfkfjdjk@yahoo.com"
console.log(/@/gi.test(str));

///////////////////////
const str2 = "привет тебе, привет ему и вам привет"
console.log(str2.search(/привет/i)); // метод поиска первого совпадения. если нет, то -1

///////////////////////
const str3 = "привет тебе, привет ему и вам привет"
console.log(str3.match(/привет/gi)); // метод вернет массив поиска рег.выр (все)

///////////////////////
const str4 = "привет тебе, привет ему и вам привет"
console.log(str4.replace(/привет/gi, "hello")); // замена найденного слова на указанное
console.log(str4.replace(/привет/gi, ""));  // если пустая строка на замену, то слово просто вырежется 