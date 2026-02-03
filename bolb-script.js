const light = document.getElementById('bright')
const body = document. getElementById("bottom")
let isOffLight = true
function pressMe(){
    if(isOffLight === true){
         light.style.background ="white"
    light.style.boxShadow = "none"
    body.style.background = "white"
    isOffLight = false
    }
    else if(isOffLight === false){
        light.style.background = "yellow"
        light.style.boxShadow = "10px 10px 50px yellow"
        body.style.background = "yellow"
        isOffLight = true
    }
}