var beranda = document.getElementById("beranda");
var tentangsaya = document.getElementById("tentangsaya");
var videosaya = document.getElementById("videosaya")
var brd = document.getElementById("brd");
var ttsy = document.getElementById("ttsy");
var vsy = document.getElementById("vsy");
var tulis = document.getElementById("tulis")
var nem = document.getElementById("nem")
var passs = document.getElementById("passs")
var okehh = document.getElementById("okehh")
var vidkok = document.getElementById("vidkok")
var latar = document.getElementById("latar")
tentangsaya.addEventListener ("click",function(){
    brd.style.display="none";
    ttsy.style.display="block";
    vsy.style.display="none";
    ttsy.style.backgroundColor="pink";
})
beranda.addEventListener ("click",function(){
    brd.style.display="block";
    ttsy.style.display="none";
    vsy.style.display="none";
    brd.style.backgroundColor="dark-blue";
})
videosaya.addEventListener ("click",function(){
    brd.style.display="none";
    ttsy.style.display="none";
    vsy.style.display="block";
    vsy.style.backgroundColor="blue";
})
okehh.addEventListener ("click",function(){
    if(passs.value==123){
        alert("password anda benar")
        latar.style.display="none"
        vidkok.style.display="block"
    }
})