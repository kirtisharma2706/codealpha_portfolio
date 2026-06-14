const words=[

"Frontend Developer",

"BCA Final Year Student",

"Programmer",

"Web Developer"

];

let i=0;

let j=0;

let current="";

let deleting=false;


function type(){

current=words[i];

document

.getElementById("typing")

.innerHTML=

current.substring(0,j);


if(!deleting){

j++;

if(j>current.length){

deleting=true;

setTimeout(type,1000);

return;

}

}

else{

j--;

if(j===0){

deleting=false;

i++;

if(i===words.length)

i=0;

}

}

setTimeout(type,100);

}


type();


function toggleTheme(){

document.body

.classList.toggle("dark");

}