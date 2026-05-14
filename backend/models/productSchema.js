import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ArticleScheme = new Schema({
 title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
    },
    imgSrc: {
      type: String, // URL or path to image
      required: true,
    },
    stars: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    quantity: {
      type: Number,
      default: 1,
      min: 0,
    }
  
});

const productData = mongoose.model("productsData", ArticleScheme);
export default productData;