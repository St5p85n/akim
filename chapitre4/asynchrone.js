//console.log("1. premier message")
/* setTimeout(()=>{
    console.log("2. deuxieme message ")
},2000) */
/* let cpt = 0;
const monInter = setInterval(()=>{
        cpt++
        console.log("2. deuxieme message "+cpt)
        if(cpt==5)
            clearInterval(monInter)
},1000)
console.log("3. troisieme message ") */
/* const seconde = document.querySelector("#seconde")
const minute = document.querySelector("#minute")
let cptS = 0
let cptM = 0
const interV = setInterval(()=>{
    cptS++
    if(cptS==60){
        cptM++
        minute.innerHTML=cptM
        cptS=0
    }
    seconde.innerHTML=cptS

    if(cptM==2)clearInterval(interV)

},1000) */

let intervalleId = null;
let compteur = 0
const val = document.querySelector("#cpt")
const btnDemarrer = document.querySelector("#btnDemarrer")
const btnPausse = document.querySelector("#btnPausse")
const btnReinitialiser= document.querySelector("#btnReinitialiser")
btnDemarrer.addEventListener("click",()=>{
    if(intervalleId!==null)return;
    intervalleId = setInterval(()=>{
        compteur++
        val.innerHTML=compteur
    },1000)
})
btnPausse.addEventListener("click",()=>{
    clearInterval(intervalleId)
    intervalleId=null
})
btnReinitialiser.addEventListener("click",()=>{
        clearInterval(intervalleId)
        compteur=0
        val.innerHTML=compteur
        intervalleId=null
})