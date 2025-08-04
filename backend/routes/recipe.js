import express from 'express';
import { getAllRecipes, getRecipeById, addRecipe, editRecipe, deleteRecipe } from '../recipe_controller/recipe_controller.js';

const router = express.Router();

router.get('/', getAllRecipes);
router.get('/:id', getRecipeById);
router.post('/', addRecipe);
router.put('/:id', editRecipe);
router.delete('/:id', deleteRecipe);
export default router;
