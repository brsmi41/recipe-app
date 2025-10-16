import React from "react";


function Recipe({recipe,index,deleteRecipe}){
    const { name, cuisine, photo, ingredients, preparation } = recipe;
    return( 
    // <div>
    //   <table>
    //     <thead>
    //     </thead>
    //     <tbody>     
             <tr >
                <td>{name}</td>
                <td>{cuisine}</td>
                <td><img src={photo} alt ={name} className = "scale-down"/></td>
                <td className="content_td"><p>{ingredients}</p></td>
                <td className="content_td"><p>{preparation}</p></td>
                <td>
                <button name="delete" onClick={() => deleteRecipe(index)}>Delete</button>
                </td>
               </tr>
    //     </tbody>
    //   </table>
    // </div>
)
}
export default Recipe;