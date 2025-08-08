var navigate = document.querySelector('.navbar__s4')
var bar = document.querySelector('.nav_bar')
var closee = document.querySelector('.close_nav')

navigate.addEventListener('click', function(){
    bar.style.left = '0.1%';
})

closee.addEventListener('click', function(){
    bar.style.left = '-60%'
})