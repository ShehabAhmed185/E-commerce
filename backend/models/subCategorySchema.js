import mongoose from "mongoose";

const Schema = mongoose.Schema;

const SubCategorySchema = new Schema({
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categoriesData",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  items: [
    {
      itemName: { type: String, required: true },
      itemImg: { type: String, default: "" },
    },
  ],
});

const subCategoryData = mongoose.model("subCategoriesData", SubCategorySchema);
export default subCategoryData;
