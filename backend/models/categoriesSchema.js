import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ArticleScheme = new Schema({
  categoryName: String,
  imgSrc: String,
});

const categoryData = mongoose.model("categoriesData", ArticleScheme);
export default categoryData;
