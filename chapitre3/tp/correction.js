import { getAllProducts,saveProducts, getTotal, findByID } from "./data.js"
const btAddProd = document.querySelector("#btAddProd")
const btUpdateProd = document.querySelector("#btUpdateProd")
btUpdateProd.style.display="none"
btUpdateProd.addEventListener("clcik",()=>{
      const formProd = document.querySelector("#formProd")
    const {nom,prix,quantite,categorie,note,id} = Object.fromEntries(new FormData(formProd))
  
})
const allProduits = getAllProducts()
const nbProd = document.querySelector("#nbProd")
console.log(getTotal())
nbProd.textContent=allProduits.length
btAddProd.addEventListener("click",(event)=>{
    const formProd = document.querySelector("#formProd")
    const {nom,prix,quantite,categorie,note} = Object.fromEntries(new FormData(formProd))
    const products = getAllProducts()
    const prod = {
        id:products.length+1,
        nom:nom,
        prix:prix,
        quantite:quantite,
        categorie:categorie,
        note:note
    }
    products.push(prod)
    saveProducts(products)
    formProd.reset()
})

/*
afficher les produits dans la table qui porte 
l'id tproduit au niveau de tbody

*/
const loadProducts = ()=>{
    const products = getAllProducts();
    const tproduit = document.querySelector("#tproduit")
    tproduit.innerHTML=""
    products.forEach(produit => {
        tproduit.innerHTML+=`
            <tr>
                <td>${produit.id}</td>
                <td>${produit.nom}</td>
                <td>${produit.prix}</td>
                <td>${produit.categorie}</td>
                <td>${produit.quantite}</td>
                <td>${produit.note}</td>
                <td>${produit.quantite*produit.prix}</td>
                <td>
                    <button class="btn btn-danger btn-sm" data-iddelete="${produit.id}">supp</button>
                    <button class="btn btn-warning btn-sm" data-idupdate="${produit.id}">editer</button>
                    </td>

            </tr>
        `
    });    
}

const tableP = document.querySelector("#tableP")
tableP.addEventListener("click",(event)=>{
    const btDelete = event.target.closest("button[data-iddelete]")
    const btUpdate = event.target.closest("button[data-idupdate]")

    if(btDelete==null && btUpdate==null)return;
    
    if(btDelete!=null){
          const idp = btDelete.dataset.iddelete
        deleteProductById(idp)
    }else{
          const idup = btUpdate.dataset.idupdate
          const produit = findByID(idup)
          document.querySelector("#nom").value = produit.nom
          document.querySelector("#prix").value = produit.prix
          document.querySelector("#quantite").value = produit.quantite
          document.querySelector("#categorie").value = produit.categorie
          document.querySelector("#note").value = produit.note
          document.querySelector("#id").value = produit.id

          btAddProd.style.display="none"
         btUpdateProd.style.display="block"
        }
  
    loadProducts()
})
const deleteProductById = (id)=>{
    const produits = getAllProducts()
   saveProducts( produits.filter(p=>p.id!=id))
}
loadProducts()
