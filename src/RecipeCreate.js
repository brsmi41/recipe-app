import React, { useState } from "react";
import "./App.css"

function RecipeCreate({handleSubmit,handleFormData,formData}) {

  // TODO: When the form is submitted, a new recipe should be created, and the form contents cleared.
  // TODO: Add the required input and textarea form elements.
  // TODO: Add the required submit and change handlers.
  
  return (
     <form name="create" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleFormData}
      />
      <input
        name="cuisine"
        placeholder="Cuisine"
        value={formData.cuisine}
        onChange={handleFormData}
      />
      <input
        name="photo"
        placeholder="URL"
        value={formData.photo}
        onChange={handleFormData}
      />
      <textarea
        name="ingredients"
        placeholder="Ingredients"
        value={formData.ingredients}
        onChange={handleFormData}
      />
      <textarea
        name="preparation"
        placeholder="Preparation"
        value={formData.preparation}
        onChange={handleFormData}
      />
      <button type="submit">Create</button>
    </form>
   
  );
}

export default RecipeCreate;
