import React from "react"

export default function Main2() {
    const [ingredients, setIngredients] = React.useState(["Potatoes","Tomatoes","Garlic","Ginger"])
    const [isShown, setShown] = React.useState(false)
    const recipe="This is sample receipe"

    function toggleRecipeShown() {
        setShown(previousValue => !previousValue)
    }

    const ingredientItems = ingredients.map((ingredient) => (
        <li key={ingredient}>{ingredient}</li>
    ))
    function handleSubmit(e) {
        // Prevent the browser from reloading the page
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const newIngredient = formData.get("ingredient")?.trim()

        console.log("newly entered:", newIngredient)
        if(newIngredient!== ""){
            setIngredients((prevItems) => [...prevItems,newIngredient])
        }
        console.log(ingredients)
        e.currentTarget.reset()
  }
    return (
        <main>
            <form className="add-ingredient-form" onSubmit={handleSubmit}>
                <input type="text" name="ingredient" placeholder="e.g. oregano" aria-label="Add Ingredient" />
                <button>Add Ingredient</button>
            </form>
            {ingredients.length > 0 && (
                <section>
                    <h2>Ingredients on hand:</h2>
                    <ul className="ingredients-list">{ingredientItems}</ul>
                </section>
                )
            }
            {ingredients.length >= 4 && (
                <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Genetate a recipe from your list of ingredients.</p>
                        <button onClick={toggleRecipeShown}>Get a recipe</button>
                        {isShown && 
                        <section>
                            <h2>Chef Claude Recommends:</h2>
                            {recipe}
                        </section>}
                    </div>
                </div>
                )
            }
        </main>
    )
}