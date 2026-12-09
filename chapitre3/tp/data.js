const CLE_SESSION = "gesti_prod"
const saveProducts = (donnees) =>{
    localStorage.setItem(CLE_SESSION,JSON.stringify(donnees))
}
const getAllProducts = ()=>{
   return localStorage.getItem(CLE_SESSION) ? JSON.parse(localStorage.getItem(CLE_SESSION)) : []
}
const getTotal = ()=>{
    const products = getAllProducts()
    return products.reduce((total,produit)=> total+produit.prix*produit.quantite , 0)
}
const findByID = (id)=>{
        const products = getAllProducts()
        return products.find(p=>p.id==id)    
}

export {saveProducts,getAllProducts,getTotal,findByID}