import { getAllMangas,saveMangas,reload,deleteById,reloadFilter,findById } from "./prepa-module.js"
const btAddM = document.querySelector("#btAddM")
btAddM.addEventListener("click",(event)=>{
    event.preventDefault()
    const myForm = document.querySelector("#myForm")
    const manga = Object.fromEntries(new FormData(myForm))
    const mangas = getAllMangas()
    /**
     * Verification afin de savoir si on doit modifier ou ajouter
     * un nouveau manga
     */
    if(manga.id){
        //console.log("Amna id donc modification")
        for (let index = 0; index < mangas.length; index++) {
            if(mangas[index].id==manga.id){
                mangas[index]=manga
            }
        }

    }else{
        //console.log("Amoul id donc nouveau manga")
        manga.id=mangas.length+1
        mangas.push(manga)
    }
    saveMangas(mangas)
    myForm.reset()
    reload()
})
const tableM = document.querySelector("#tableM")
tableM.addEventListener("click",(event)=>{
    event.preventDefault()
    const bts = event.target.closest("button[data-idsup]")
    const btupdate = event.target.closest("button[data-idupdate]")

    if(bts==null && btupdate==null)return;

    if(bts!=null){
        const ids = bts.dataset.idsup
        deleteById(ids)
    }else{
        const idupdate = btupdate.dataset.idupdate
        const manga = findById(idupdate)
        document.querySelector("#nom").value=manga.nom
        document.querySelector("#boffice").value=manga.boffice
        document.querySelector("#categorie").value=manga.categorie
        document.querySelector("#id").value=manga.id

    }
    
    reload()

})

//filtrer ou recher dans le tableau
const rechercher = document.querySelector("#rechercher")
rechercher.addEventListener("input",(event)=>{
    const mangas = getAllMangas()
    const mangasFiltrer= mangas.filter(m=>m.nom.toLowerCase().includes(rechercher.value.toLowerCase()))
    reloadFilter(mangasFiltrer) 
})
reload()