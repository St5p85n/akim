const users = [
    {id:1,nom:"Moimouna"},
    {id:2,nom:"Gueye"},
    {id:3,nom:"Binta"}
]
const produit = [
    {id:1,libelle:"Tiktok"},
    {id:2,libelle:"JavaScript"},
]
const commande = [
    {id:1,idUser:3,prodId:1},
    {id:2,idUser:2,prodId:2}
]
//finuser = un User (user exist,user not exist)
//fincomd = une commande (commande exist, not exist)
//findProduit = un produit (soit c'est tiktok , soit c'est Javascrit)
/* CODE SUNCHRONE */
/* //rechercher un user a travers son id (id user)
const findUserById = (id) => users.find(u=>u.id==id)
//rechercher un produit a travers son id (id produit)
const findProduitById = (id)=> produit.find(p=>p.id==id)
//rechercher la commande d'un user a traver l'id user (id user)
const findCommndeUser = (idU)=>commande.find(c=>c.idUser==idU)
//lancer l'ensemble des appel aux methodes ci-dessus
const load = (idUser)=>{
    const user = findUserById(idUser)
    if(user){
        const cmdUser = findCommndeUser(idUser)
        if(cmdUser){
                const prod = findProduitById(cmdUser.prodId)
                if(prod.libelle!=="Tiktok"){
                    console.log("Excellent avec JavaScript")
                }else{
                    console.log("ce user ne se forme pas en javscript")
                }
        } else{
            console.log(`Amoul command pour le user  avec ce id ${idUser}`)
        }
    }else{
        console.log(`Amoul user avec ce id ${idUser}`)
    }
}

load(3) */
function division(a,b){
    return new Promise((resolve, reject) => {
        if(b==0) reject("division impossible")
        else{
            const r = a/b
            resolve(`Le resultat donne ${r}`)
        }
    })
}

/* CODE ASYNCHRONE */
//rechercher un user a travers son id (id user)
const findUserById = async (id) => {
    const user= users.find(u=>u.id==id)
    if(!user) throw new Error("User n'existe pas")
    
        return user
}

//rechercher un produit a travers son id (id produit)
const findProduitById = async (id)=> {
    const prod = produit.find(p=>p.id==id)
    if(!prod) throw new Error("Produit n'existe pas")
    
        return prod
}
//rechercher la commande d'un user a traver l'id user (id user)
const findCommndeUser = async (idU)=>{
    const cmd = commande.find(c=>c.idUser==idU)
    if(!cmd)throw new Error("Commande n'existe pas")
    return cmd
}
//console.log(findUserById(1))
/***
 * Enchainement des appel asynchrone


findUserById(2)
.then(e=>findCommndeUser(e.id))
.then(x=>findProduitById(x.prodId))
.then(p=>console.log(p))
.catch(erreur => console.log(erreur))
.finally(()=>console.log("Procedure termine"))
 */

async function getAllPost (){
    const url = "https://jsonplaceholder.typicode.com/albums/20"
    try {
        const reponse = await fetch(url)
        if(reponse.ok){
        const data = await reponse.json()
         console.log(data)
         console.log("ici")
        }
       
    } catch (error) {
        console.log(error)
    }
}
getAllPost()
.then(e=>console.log(""))