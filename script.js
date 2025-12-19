// initialization
// condition
// increment

function print_table(){

    const num = document.querySelector(".table").value
    const start = document.querySelector(".start").value
    const end = document.querySelector(".end").value

    let output = document.querySelector("#output")
    output.innerHTML = ""

    for (let i = +start; i <= +end; i++) {
        const result =  `${num} X ${i} =   ${i * num}`
        output.innerHTML += `<div>${result}</div><br>`
    }
}