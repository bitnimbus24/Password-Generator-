let upp = document.querySelector('#uppercase');
let low = document.querySelector('#lowercase');
let num = document.querySelector('#numbers');
let sym = document.querySelector('#symbols');

let pl = document.querySelector("#length");

let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercase = "abcdefghijklmnopqrstuvwxyz";
let symbol = "!@#$%^&*";
let number = "0123456789";

let box = document.querySelector("#password");
let copybtn= document.querySelector("#copy")

let gen = document.querySelector("#generate");

gen.addEventListener("click", function() {

    let strings = "";
    let boxstr = "";
    let passlen = Number(pl.value);

    if(upp.checked) {
        strings += uppercase;

        let randomIndex = Math.floor(Math.random() * uppercase.length);
        boxstr += uppercase[randomIndex];
    }

    if(low.checked) {
        strings += lowercase;

        let randomIndex = Math.floor(Math.random() * lowercase.length);
        boxstr += lowercase[randomIndex];
    }

    if(num.checked) {
        strings += number;

        let randomIndex = Math.floor(Math.random() * number.length);
        boxstr += number[randomIndex];
    }

    if(sym.checked) {
        strings += symbol;

        let randomIndex = Math.floor(Math.random() * symbol.length);
        boxstr += symbol[randomIndex];
    }

    if(strings.length === 0 || boxstr.length > passlen) {
        box.value = "Invalid options!";
        return;
    }

    let remaining = passlen - boxstr.length;
    for(let i = 0; i < remaining; i++) {

        let randomIndex = Math.floor(Math.random() * strings.length);
        let randomChar = strings[randomIndex];

        boxstr += randomChar;
    }
    let passwordArray = boxstr.split("");

    for(let i = passwordArray.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        let temp = passwordArray[i];
        passwordArray[i] = passwordArray[j];
        passwordArray[j] = temp;
    }

    boxstr = passwordArray.join("");

    box.value = boxstr;

    
});

copybtn.addEventListener("click", function(){
    navigator.clipboard.writeText(box.value);
    copybtn.innerText= "Copied! ";
    setTimeout(function() {
        copybtn.innerText = "Copy";
    }, 2000);
})