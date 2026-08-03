const hour=new Date().getHours();
let greeting;
if (hour>18){
    greeting="good evening";
}
else{
    greeting="good night"
}
document.getElementById("dd").innerHTML=greeting;

const date=new Date().getday();
let day;
switch(date){
    case 0:
        day="Sunday";
        break;
    case 1:
        day="Mon";
        break;
}
document.getElementById("dd").innerHTML="Today day is:"+day;