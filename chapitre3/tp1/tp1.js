import { tableContent } from "./module.js"
// produit(id,nom,prix,qte,categorie)
const btnAp = document.querySelector("#btnAp")
const myForm = document.querySelector("#myForm")
const CLE_SHOP = "aissatou_Bouy"
//const etudiant = {id:1,name:"Fatou"}

//localStorage.setItem("isi",JSON.stringify(etudiant))
//.log(localStorage.getItem("isi"))
//const k = JSON.parse(localStorage.getItem("isi"));
//console.log(k.name)
//console.log(k)
btnAp.addEventListener("click",(event)=>{
    event.preventDefault()

    const {nom,prix,qte,categorie} = Object.fromEntries(new FormData(myForm))
    let produit = {nom,prix,qte,categorie}
    const data = getDataFromBd();
    produit.id = data.length+1
    data.push(produit)
    saveData(data);
    myForm.reset();
    displayAll()
})

const getDataFromBd = ()=>{
    return localStorage.getItem(CLE_SHOP)? JSON.parse(localStorage.getItem(CLE_SHOP)) : []
}
const saveData = (data) =>{
    localStorage.setItem(CLE_SHOP,JSON.stringify(data))
}
const displayAll = ()=>{
    const tableP = document.querySelector("#tableP")
    const datas = getDataFromBd();
    tableP.innerHTML="";
     datas.forEach((element,index) => {
        tableP.innerHTML+=tableContent(element,index)
    });
}

displayAll()