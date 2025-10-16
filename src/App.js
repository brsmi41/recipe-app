import React, { useState } from "react";
import "./App.css";
import RecipeCreate from "./RecipeCreate";
import RecipeList from "./RecipeList";
import RecipeData from "./RecipeData"

function App() {
  const initFormData = {
    name: "",
    cuisine: "",
    photo: "",
    ingredients: "",
    preparation: ""
  };

  const [formData, setFormData] = useState({...initFormData});
    const handleFormData = ({target})=>{
        setFormData({
        ...formData,[target.name]: target.value,
    })
    }
   
  const [recipes, setRecipes] = useState(RecipeData);
  const createRecipe = (newRecipe)=>{
      setRecipes((currentRecipe)=>[
        ...currentRecipe,newRecipe
      ])

  }


    const handleSubmit= (e)=>{
    e.preventDefault()
    createRecipe(formData)
    setFormData({...initFormData})
  }
      const deleteRecipe = (indexToDelete)=>{
      setRecipes((currentRecipe)=>
        currentRecipe.filter((recipe,index)=> index !== indexToDelete),
      
      )

  }
console.log(recipes)
  // TODO: Add the ability for the <RecipeList /> component to list and delete an existing recipe.
  // TODO: Add the ability for the <RecipeCreate /> component to create new recipes.

  
  return (
    <div className="App">
      <header><h1>Delicious Food Recipes</h1></header>
      <RecipeList recipes={recipes} deleteRecipe={deleteRecipe}/>
      <RecipeCreate formData={formData} handleFormData={handleFormData} handleSubmit={handleSubmit}  />
    </div>
  );
}

export default App;
