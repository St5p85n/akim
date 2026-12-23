const isPaire = (val ) => new Promise((resolve, reject) => {
    if(val%2==0){
        resolve("C'est un nombre paire")
    }else{
        reject("le nombre n'est pas paire")
    }   
})

//console.log(isPaire(3))
/* isPaire(7)
    .then(x => console.log(`Promesse Tenue : ${x}`))
    .catch(y => console.log(`Promesse non tenue : ${y}`))
    .finally( ()=>console.log("Verification de nombre paire termine")) */
async function salutation(){
    console.log("Bonjour")
    try {
        
    } catch (error) {
        
    }
}

console.log(salutation())