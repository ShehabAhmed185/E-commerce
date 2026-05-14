import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ArticleScheme = new Schema({
  name: String,
  image: String,
  slug: String,
});

const brandsData = mongoose.model("brandsData", ArticleScheme);
export default brandsData;
