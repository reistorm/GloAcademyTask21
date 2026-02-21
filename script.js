const text = document.getElementById('text')
const numberInput = document.getElementById('number')
const form = document.getElementById('form')

//text.textContent = text.textContent.replace(/Lorem/gi, "Лорем")
text.innerHTML = text.innerHTML.replace(/<span>[\w\s]+<\/span>/gi, (str, $1) => {
    return `<strong>${$1}</strong>`
})


const textInput = document.getElementById('text')

textInput.addEventListener('input', (e) => {
    console.log(e.target.value.replace(/\d+/, "")); // получает то, что вводят в форму без чисел
    e.target.value = e.target.value.replace(/\d+/, "") // в форму получится ввести только буквы без чисел
})

numberInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D+/, "") // d меняет на D, т.к. надо вносить только цифры, но поддерживает англ E
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isError = false

    if (!/[^а-яА-Я]+/g.test(textInput.value) && textInput.value !== '') {
        alert('Только кирилица в инпуте')
    } else {
        isError = true
    }

    if (!/[^\в]+/g.test(numberInput.value) && numberInput.value !== '') {
        alert('Только числа в инпуте')
    } else {
        isError = true
    }

    if (!isError) {
        alert('Данные отправлены')
    }

})