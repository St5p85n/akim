const tableContent = (prod,index) => {
    return  `
             <tr>
                <td>${prod.id}</td>
                 <td>${prod.nom}</td>
                <td>${prod.prix}</td>
                <td>${prod.qte}</td>
                <td> <button id="btR">supprimer</button></td>
            </tr>
            `
}

export {tableContent}