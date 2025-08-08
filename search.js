var search = document.getElementById("prosearch")
var loca = document.querySelector(".itemName")
var items = loca.querySelectorAll("div")

search.addEventListener("keyup" , function(){
    var val = event.target.value.toUpperCase()
    for(i=0; i<items.length; i++){
        var name = items[i].querySelector(".name").textContent.toUpperCase()
        if(name.indexOf(val) < 0){
            items[i].style.display = "none"
        }else{
            items[i].style.display = "block"
        }
    }
})