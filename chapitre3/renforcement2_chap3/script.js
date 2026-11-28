const btA = document.querySelector("#btA")
const M_KEY = "mbousso"
btA.addEventListener("click",(event)=>{
    event.preventDefault();
    const formE = document.querySelector("#formE")
    const {email,nom} = Object.fromEntries(new FormData(formE))
    const etu = {email,nom}
    const data = readData()
    data.push(etu)
    saveData(data)
    formE.reset()
    displayAll()
})

const readData = ()=>{
    return localStorage.getItem(M_KEY)? JSON.parse(localStorage.getItem(M_KEY)) : []
}
const saveData = (data) =>{
    localStorage.setItem(M_KEY,JSON.stringify(data))
}
const displayAll = ()=>{
    const listes = document.querySelector("#listes")
    const data = readData()
    listes.innerHTML=""
    data.forEach((element,index) => {
        listes.innerHTML+=`
                <tr>
                    <td>${index+1}</td>
                    <td>${element.nom}</td>
                    <td>${element.email}</td>
                    <td>
                        <button class="btn btn-danger btn-sm">supprimer</button>
                    </td>
                </tr>
        `
    });
}
displayAll();