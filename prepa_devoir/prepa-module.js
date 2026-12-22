/**
 *  <tr>
                                <th scope="row">1</th>
                                <td>Mark</td>
                                <td>Otto</td>
                                <td>@mdo</td>
                                <td>@mdo</td>
                                </tr>
                               
 */
const ACCESS_KEY = "prepa_devoir"
const getAllMangas = ()=>{
   return localStorage.getItem(ACCESS_KEY) ?  JSON.parse(localStorage.getItem(ACCESS_KEY)): []
}
const saveMangas = (mangas)=>{
    localStorage.setItem(ACCESS_KEY,JSON.stringify(mangas))
}
const newLineManga = (manga)=>{
    return `

            <tr>
                <th scope="row">${manga.id}</th>
                <td>${manga.nom}</td>
                <td>${manga.boffice}</td>
                <td>${manga.categorie}</td>
                <td>
                    <button class="btn btn-danger btn-sm" data-idsup="${manga.id}">sup</button>
                    <button class="btn btn-warning btn-sm" data-idupdate="${manga.id}">editer</button>

                    </td>
                </tr>
        `
}
const reload = ()=>{
    const mangatbody = document.querySelector("#mangatbody")
    const mangas = getAllMangas()
    /*
    mangatbody.innerHTML=""
    mangas.forEach(m => {
        mangatbody.innerHTML+=newLineManga(m) 
    });*/
   mangatbody.innerHTML=  mangas.map(newLineManga).join("")
}

const reloadFilter = (mangas)=>{
    const mangatbody = document.querySelector("#mangatbody")
   mangatbody.innerHTML=  mangas.map(newLineManga).join("")
}
const deleteById = (id)=>{
    const mangas = getAllMangas()
    saveMangas(mangas.filter(m=>m.id!=id))
}
const findById =(id)=>{
    const mangas = getAllMangas()
    return mangas.find(p=>p.id==id)
}                     
export {getAllMangas,saveMangas,reload,deleteById,reloadFilter,findById}