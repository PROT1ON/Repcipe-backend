import express from "express"
import { createRecipe, deleteRecipe, getAllRecipe, getRecipe, updateRecipe } from "../../controller/Recipe/index.js"

const router = express.Router()

router.get('',getAllRecipe)

router.get("/:id", getRecipe)
router.post("/",createRecipe)
router.put("/:id",updateRecipe)
router.delete("/:id",deleteRecipe)

export default router