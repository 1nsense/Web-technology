let userName = prompt("Посетитель сайта, как твое имя?");
if (userName == "" || userName == null) {
    alert("Как хочешь (");
}
else {
    alert("Здравствуй, " + userName + "!");
}

const myButton = document.getElementById("myBtn" );
myButton.addEventListener( "click", function () {   alert( "Кнопка нажата!" ); });

const clickerButton = document.getElementById("clickerBtn" );
let counter = 0;
clickerButton.addEventListener( "click", function () {
    console.log("Нажатий на кнопку: " + ++countergit --version);
});