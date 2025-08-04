import Recipe from "../model/recipeSchema.js";

const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    console.error('Error in getAllRecipes:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json(recipe);
  } catch (error) {
    console.error('Error in getRecipeById:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const addRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions,time, coverImage } = req.body;

    if (!title || !ingredients || !instructions) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newRecipe = new Recipe({
      title,
      ingredients,
      instructions,
      coverImage,
      time,
    });

    const savedRecipe = await newRecipe.save();

 
    res.status(201).json({
      message: 'Recipe added successfully',
      recipe: savedRecipe,
    });
  } catch (error) {
    console.error('Error in addRecipe:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



const editRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions, coverImage } = req.body;
    const { id } = req.params;
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      id,
      { title, ingredients, instructions, coverImage },
      { new: true }
    );
    if (!updatedRecipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json({
      message: 'Recipe updated successfully',
      recipe: updatedRecipe,
    });
  } catch (error) {
    console.error('Error in editRecipe:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRecipe = await Recipe.findByIdAndDelete(id);
    if (!deletedRecipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    console.error('Error in deleteRecipe:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getAllRecipes, getRecipeById, addRecipe, editRecipe, deleteRecipe };