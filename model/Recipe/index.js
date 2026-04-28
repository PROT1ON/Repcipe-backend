import mongoose from "mongoose"

const recipeSchema =new mongoose.Schema ( {

    title:{
        type:String,
        required:true
    },
    desc:{
        type:[String],
        required:true,
        minlength : 10,
        maxlength:50
    },
    category: {
        type:String,
        enum:['veg' , 'non-veg', 'bakery'],
        required:true,
    },
    ingredients :{
        type:String,
        required:true
    },
    time: {
        type:String,
        requried:true
    },
    steps: {
        type:String,
        required:true
    },
    photo: {
        type:String
    }

}, {timestamps:true})

export default mongoose.model("recipeSchema", recipeSchema)