import Recipe from "../../model/Recipe/index.js"


export const getAllRecipe = async(req,res) => {
try {
    const Recipes = await Recipe.find({})
    req.status(201).json({success:true , data:Recipes})
} catch (error) {
        res.status(201).json({success:true, message:"Error while fetching the recipes"})

}
}

export const getRecipe = async(req,res) => {
const id= req.params.id;
try {
    const oneRecipe = await Recipe.findById({id})
    res.status(201).json({success:true, data:Recipe})
} catch (error) {
        res.status(201).json({success:true, message:"Recipes cant be found "})

}

}
// Create recipe
export const createRecipe = async(req, res) => {
    const newRecipe = new Recipe(req.body)

    if (!title || !desc || !category || !time){
        res.status(404).json({message:"Please fill all the requried fields"})
    }
    try {
        const savedRecipe =await newRecipe.save()
        res.status(201).json({success:true , data:savedRecipe})
    } catch (error) {
        return res.status(400).json({success:false})
    }
}

export const updateRecipe = async(req,res) => {
    const id = req.params.id
    try {
        const updatedRecipe  = await Recipe.findByIdAndUpdate(id, {
            $set: req.body
        }, {new:true})
        res.status(201).json({success:true , data:updateRecipe})
    } catch (error) {
        
    }
}


export const deleteRecipe = async(req,res) => {
const id= req.params.id
try {
    const deletedRecipe = await Recipe.findanddelete({id})
    res.status(201).json({success:true, data:Recipe})
} catch (error) {
        res.status(201).json({success:true, message:"Recipes cant be found "})

}
}