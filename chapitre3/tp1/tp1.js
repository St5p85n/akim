const btnAp = document.querySelector("#btnAp")
console.log(btnAp.dataset.bta)
const KEY_PROD = "gestion_produits"

btnAp.addEventListener("click",(event)=>{
    const myForm = document.querySelector("#myForm")
    const {nom,prix,categorie,qte,id} = Object.fromEntries(new FormData(myForm))
    if(id)
    {
        //const prod = getProduitById(id)
        const data = getDataFromLocalStorage();
        for(let i=0;i<data.length;i++){
            if(data[i].id==id){
                data[i].nom=nom
            }
        }
        saveDataLocalStorage(data)
    }
    else
    {
        const data = getDataFromLocalStorage()
    const produit = {
        id:data.length+1,
        nom:nom,
        prix:prix,
        categorie:categorie,
        qte:qte
    }
    data.push(produit)
    saveDataLocalStorage(data)
    myForm.reset()
    }
    
    refreshTable() 
})
const getDataFromLocalStorage = ()=>{
    return localStorage.getItem(KEY_PROD) ? JSON.parse(localStorage.getItem(KEY_PROD)) : []
}
const saveDataLocalStorage = (donnees) =>{
    localStorage.setItem(KEY_PROD,JSON.stringify(donnees))
}
const refreshTable = ()=>{
    const maTable = document.querySelector("#maTable")
    const data = getDataFromLocalStorage()
    maTable.innerHTML=""
    data.forEach(prod => {
        maTable.innerHTML+=
         `<tr>
            <td>${prod.id}</td>
            <td>${prod.nom}</td>
            <td>${prod.prix}</td>
            <td>${prod.categorie}</td>
            <td>${prod.qte}</td>
            <td>
                <button  class="btn btn-danger" data-idpro="${prod.id}">sup</button>
                <button  class="btn btn-warning" data-iddel="${prod.id}">edit</button>
            </td>
         </tr>`
    });
}

const tProd = document.querySelector("#tProd")
tProd.addEventListener("click",(event)=>{
    const bt = event.target.closest("button[data-idpro]")
    const btE = event.target.closest("button[data-iddel]")

    if(bt==null && btE==null)return
   
    if(bt!=null){
    const idSup = bt.dataset.idpro
    const data = getDataFromLocalStorage();
    saveDataLocalStorage(data.filter(p=>p.id!=idSup))
    }else if(btE!=null){
        const idAe = Number(btE.dataset.iddel)
        const prod = getProduitById(idAe)
        document.querySelector("#nomP").value=prod.nom
        document.querySelector("#prixP").value=prod.prix
        document.querySelector("#categorieP").value=prod.categorie
        document.querySelector("#qteP").value=prod.qte
        document.querySelector("#idprod").value=prod.id

        //idprod
    }
    refreshTable()
})

const getProduitById = (id)=>{
    const data = getDataFromLocalStorage();
    return data.find(p=>p.id===id)
}

refreshTable()

