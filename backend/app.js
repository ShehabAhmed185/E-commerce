import express from "express";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
import cors from "cors";
import dotenv from "dotenv";
import cusData from "./models/mySchema.js";
import categoryData from "./models/categoriesSchema.js";
import subCategoryData from "./models/subCategorySchema.js";
import productData from "./models/productSchema.js";
import brandsData from "./models/brandsSchema.js";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import multer from "multer";
import { count } from "console";
import nodemailer from "nodemailer"; 

const pathDB = "mongodb://localhost:27017/ecommereceDB";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: "yourSecretKey",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: pathDB,
    collectionName: "sessions",
    ttl: 60 * 60 * 24 // 1 day
  }),
  cookie: {
    httpOnly: true,
    secure: false, // set to true if using HTTPS
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

let productsArr = [
  {
    imgSrc: "ss",
    price: 20,
    stars: 4,
    category: "Shoes",
    description: "Nice running shoes",
    quantity: 10
  },
  {
    imgSrc: "ss",
    price: 15,
    stars: 5,
    category: "Clothes",
    description: "T-shirt",
    quantity: 50
  },
  {
    imgSrc: "ss",
    price: 99,
    stars: 3,
    category: "Electronics",
    description: "Smartwatch",
    quantity: 5
  }
];





export async function sendResetCode(userEmail) {
  try {
    const resetCode = Math.floor(100000 + Math.random() * 900000);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true, 
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const html = `
      <h1>Hello User</h1>
      <p>This is your password reset code:</p>
      <h2>${resetCode}</h2>
      <p>This code is valid for <b>3 minutes only</b>.</p>
    `;

    const info = await transporter.sendMail({
      from: `"E-Commerce App" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: "Password Reset Code",
      html,
    });

    console.log(" Email sent:", info.messageId);

    return { success: true, messageId: info.messageId, code: resetCode };
  } catch (error) {
    console.error(" Error sending email:", error.message);
    return { success: false, error: error.message };
  }
}
app.delete("/delete-all", async (req, res) => {
  try {
    const result = await productData.updateMany(
      { price: 200 }, // filter
      {
        $set: {
          imgSrc: "/images/slider-image-1.jpeg",
        },
      }
    );

    res.status(200).json({
      success: true,
      message: "Products updated successfully",
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


app.post("/add-brand", async (req, res) => {
  try {
    const brand = new brandsData({
      name: req.body.name,
      image: req.body.image,
      slug: req.body.slug,
    });

    const saved = await brand.save();

    res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.post("/add-product", async (req, res) => {
  try {
    const newProduct = new productData({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      imgSrc: req.body.imgSrc,
      stars: req.body.stars,
      quantity: req.body.quantity,
    });

    const savedProduct = await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      data: savedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});





app.post("/add_to_DB",async (req,res)=>{
  try {
    const cat = productData.insertOne({title:"Snacks",description:"ddddddddddddd",price:"23",category:"Super Market",imgSrc:"/images/slider-image-2.jpeg",stars:4,quantity:55})

    if(cat)
     res.json({ message: "Data Saved Successfully" });
  } catch (error) {
    console.log(error)
  }
})

app.post("/add_to_DB_Brands",async (req,res)=>{
  try {
    const brnd = brandsData.insertOne({name:"IOS",image:"/images/ios.png",slug:"ios"})

    if(brnd)
     res.json({ message: "Data Saved Successfully" });
  } catch (error) {
    console.log(error)
  }
})

app.delete("/destroySession", async (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to destroy session",
          error: err,
        });
      }

      return res.status(200).json({
        success: true,
        message: "Session destroyed successfully",
      });
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error,
    });
  }
});



app.post("/add_to_DB_subCategory", async (req, res) => {
  try {
    const catData = await categoryData.find();

    // Build subcategories for each category
    const subCategories = catData.map((item) => ({
      categoryId: item._id,
      name: item.categoryName, // subcategory name same as category name for now
      items: [
        { itemName: "test item 1" },
        { itemName: "test item 2" },
        { itemName: "test item 3" },
        { itemName: "test item 4" },
        { itemName: "test item 5" },
      ],
    }));

    // Insert all at once
    await subCategoryData.insertMany(subCategories);

    res.json({ success: true, message: "Subcategories saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

//API
app.get("/products", async (req,res)=>{
  try {
    const products = await productData.find();
    return res.json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});



app.get("/", (req, res) => {
  req.session.count = 0;
  if (!req.session.productIDsToFavourits) req.session.productIDsToFavourits = [];
  if (!req.session.cart) req.session.cart = [];
  res.json({ message: "Welcome, please index" });
});

app.get("/loginPage", (req, res) => res.json({ message: "Welcome, please login" }));

async function getProductData() {
  let pData = {
    musicArr : [],
    menArr:[],
    womenArr:[],
    superMarketArr:[],
    babyToyArr:[],
    homeArr:[],
    booksArr:[],
    beautyArr:[],
    mobilesArr:[],
    electroArr:[]
  }
  const productdata = await productData.find().exec();
  for (let i = 0; i < productdata.length; i++) {
    if(productdata.category == "Music")
      pData.musicArr[i].push(productdata[i]);
    else if(productdata.category == "Men's Fashion")
      pData.menArr[i].push(productdata[i]);
    else if(productdata.category == "Women's Fashion")
      pData.womenArr[i].push(productdata[i]);
    else if(productdata.category == "SuperMarket")
      pData.superMarketArr[i].push(productdata[i]);
    else if(productdata.category == "Baby & Toys")
      pData.babyToyArr[i].push(productdata[i]);
    else if(productdata.category == "Home")
      pData.homeArr[i].push(productdata[i]);
    else if(productdata.category == "Books")
      pData.booksArr[i].push(productdata[i]);
    else if(productdata.category == "Beauty & Health")
      pData.beautyArr[i].push(productdata[i]);
    else if(productdata.category == "Mobiles")
      pData.mobilesArr[i].push(productdata[i]);
    else if(productdata.category == "Electronics")
      pData.electroArr[i].push(productdata[i]);
  }
  return pData;
}

app.get("/home",async (req,res)=>{
  try {
    let userId = -1;
    if(req.session.userId){
      userId =req.session.userId;
    }
    const pData = getProductData();
    const token = jwt.sign({ success:"true",userId,pData}, "jwtSecretKey", { expiresIn: "1d" });
    return res.status(200).json({ success: true, message: "product data are sent",token });
  } catch (error) {
    console.log(error)
  }
});

app.get("/getCategories", async (req,res)=>{
  try {
    const catData = await categoryData.find();
    return res.status(201).json({ success: true, data: catData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get("/getSubCategories/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Find all subcategories that belong to this category
    const subCategories = await subCategoryData.find({ categoryId });

    if (!subCategories || subCategories.length === 0) {
      return res.status(404).json({ success: false, message: "No subcategories found" });
    }

    res.json({ success: true, data: subCategories });
  } catch (error) {
   return res.status(500).json({ success: false, error: error.message });
  }
});


app.get("/getBrands",async(req,res)=>{
  try {
      const brands = await brandsData.find();
      if(brands)
        return res.status(201).json({success:true,data:brands})
      else
        return res.status(404).json({success:true,data:[]})

    
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
})

app.get("/getSpecificBrand/:brandId",async (req,res)=>{
  try {
    const {brandId} = req.params;
      const brand = await brandsData.findById(brandId);
      if(brand)
        return res.status(201).json({success:true,data:brand})
      else
        return res.status(404).json({success:true,data:[]})

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});


app.get("/getDetails/:productId",async (req,res)=>{
  try {
    const {productId} = req.params;
    const product = await productData.findById(productId);
    return res.status(201).json({success:true, 
      data :product
    });
    
  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});

app.get("/relatedProducts/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const { productId } = req.query; // send productId as query param

    const relatedProducts = await productData.find({
      category,
      _id: { $ne: productId }, // exclude current product
    });

    return res.status(200).json({
      success: true,
      data: relatedProducts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error,
    });
  }
});

// Wishlist endpoints 
app.get("/getWishlist",async (req,res)=>{
  try {
    if(!req.session.productIdToWishList) {
      req.session.productIdToWishList = [];
      return res.status(201).json({success:true, 
      count:0,
      data :[]
    });
    }
    let productIdToWishList = [];
    for(let item of req.session.productIdToWishList)
      productIdToWishList.push(item)
    let productArr = [];
    let product
    for (let i = 0; i < productIdToWishList.length; i++) {
       product = await productData.findById(productIdToWishList[i]);
       productArr.push(product);
    }
    return res.status(201).json({success:true, 
      count: productArr.length,
      data :productArr
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});


app.delete("/removeFromWishlist/:productId",async (req,res) => {
  try {
    const {productId} = req.params;
    let productIdToWishList =[];
    if(!req.session.productIdToWishList) {
      req.session.productIdToWishList = [];
      return res.status(201).json({success:true, 
        message:"WishList already empty",
        data :productIdToWishList
    });
    }
    for(let item of req.session.productIdToWishList){
      if (item != productId)
        productIdToWishList.push(item);
      
    }
    req.session.productIdToWishList = productIdToWishList;
    return res.status(201).json({success:true, 
      message:"Producted Removed From WishList Successfully",
      data :productIdToWishList
    });
    
  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
})

// post end point addToWishlist
app.post("/addToWishlist", async (req,res)=>{
  try {
    const {productId} = req.body;
    if(!req.session.productIdToWishList) req.session.productIdToWishList = [];
    let productIdToWishList = [];
    req.session.productIdToWishList.push(productId);
    req.session.wishListCount =  req.session.productIdToWishList.length
   for(let item of req.session.productIdToWishList ){
      productIdToWishList.push(item)
   }
    return res.status(201).json({success:true, 
      message:"Producted Added To WishList Successfully",
      data :productIdToWishList
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});



app.get("/getCart", async (req, res) => {
  try {
    const token = req.headers.token;

    return res.json({
      success: true,
      numOfCartItems: req.session.count || 0,
      data: {
        _id: req.session.cartId,
        totalCartPrice: req.session.totalCartPrice || 0,
        products: req.session.cartProduct || [],
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});



app.put("/update_cart/:productId" ,async(req,res)=>{
    try {
    const {productId} = req.params;
    const {count} = req.body;
    const token = req.headers.token;
    let cartProduct = req.session.cartProduct || [];

    
      for (let i = 0; i < cartProduct.length; i++) {
          if(cartProduct[i].product.id == productId )  {
              cartProduct[i].count = count;
              let product = await productData.findById(productId).lean();
              if(product)
               cartProduct[i].price = count * product.price;
            }
      }
      let totalPrice = 0;
      for (let i = 0; i < cartProduct.length; i++) 
          totalPrice += cartProduct[i].price

      req.session.totalCartPrice = totalPrice;
      req.session.cartProduct = cartProduct;
       return res.json({
      success: true,
      numOfCartItems: req.session.count,
      data: {
        _id: req.session.cartId,
        totalCartPrice: req.session.totalCartPrice,
        products: req.session.cartProduct,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});

app.delete("/removeProduct/:productId", async(req,res)=>{
  try {
    const {productId} = req.params;
    let price =0;
    let newCartProduct = [];
    if (!req.session.cartProduct || !req.session.count || !req.session.totalCartPrice) {
      res.status(201).json({message:"req.session.cartProduct is Empty"})
    }
    for (let item of req.session.cartProduct) {
      if(item.product.id != productId)
       newCartProduct.push(item)
      else
        price =item.price;
    }
    req.session.cartProduct = newCartProduct;
    req.session.count--;
    req.session.totalCartPrice -= price;

      if (req.session.count <= 0) {
      req.session.cartProduct = [];
      req.session.count = 0;
      req.session.totalCartPrice = 0;
      req.session.cartId = null;
    }
 
    return res.json({
    success: true,
    numOfCartItems: req.session.count,
    data: {
      _id: req.session.cartId,  
      totalCartPrice: req.session.totalCartPrice,
      products: req.session.cartProduct,
    },
  });
    
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});

app.post("/forgotPasswords", async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Check if email exists in DB
    const user = await cusData.findOne({ email });
    if (!user) {
      return res.status(400).json({
        status: false,
        message: "Wrong Email",
      });
    }

    // 2. Send reset code
    const result = await sendResetCode(email);

    if (!result.success) {
      return res.status(400).json({
        status: false,
        message: "Failed to send reset code",
        error: result.error,
      });
    }

    // 3. Store reset code temporarily in session (3 min)
    req.session.resetCode = result.code;
    req.session.resetCodeExpires = Date.now() + 3* 60 * 1000;

    return res.status(200).json({
      status: true,
      message: "You will receive a reset code in your email",
      yourMessageId: result.messageId,
      // ⚠️ Uncomment for testing:
      // code: result.code
    });
  } catch (error) {
    console.error("❌ Forgot password error:", error.message);
    return res.status(500).json({
      status: false,
      message: "Something went wrong!",
      error: error.message,
    });
  }
});





app.put("/resetPassword", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and new password are required",
      });
    }

    // 1. Find user by email
    const user = await cusData.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found with this email",
      });
    }

    // 2. Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 3. Update password in DB
    user.password = hashedPassword;
    await user.save();

    // 4. Return success (here you could generate a JWT instead of mock token)
    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      token: "newTokenHere", // replace later with a real JWT
    });
  } catch (error) {
    console.error("Error resetting password:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error,
    });
  }
});

app.post("/resetCode",async(req,res)=>{
try {
     const code = req.session.resetCode;
     const {resetCode} = req.body;
     if(resetCode == code &&  req.session.resetCodeExpires > Date.now()){
       req.session.resetCode =null;
      req.session.resetCodeExpires =null;
      return res.status(201).json({status:true});
     }else
      return res.status(400).json({status:false});

  
} catch (error) {
   return res.status(500).json({ success: false, message: "Something went wrong!", error });
}
});

app.post("/payNow/:cartID", async (req, res) => {
  try {
    const { cartID } = req.params;
    const { shippingAddress } = req.body;
  console.log(cartID)
  console.log(shippingAddress)
  return res.status(200).json({message :"DONE"});

} catch (error) {
   return res.status(500).json({ success: false, message: "Something went wrong!", error });
}
});




app.post("/addToCart", async (req, res) => {
  try {
    const token = req.headers.token;
    const { productId } = req.body;

    if (!req.session.cart) req.session.cart = [];

    let newProduct = true;
    for (let item of req.session.cart) {
      if (item.product_id == productId) {
        item.quantity++;
        newProduct = false;
      }
    }
    if (newProduct) req.session.cart.push({ product_id: productId, quantity: 1 });

    req.session.count = req.session.cart.length;

    const proData = await productData.findById(productId);
    if (!req.session.totalCartPrice) req.session.totalCartPrice = 0;
    req.session.totalCartPrice += proData.price;

    if (!req.session.cartId) req.session.cartId = new mongoose.Types.ObjectId();

    let cartProduct = [];
    for (let item of req.session.cart) {
      let product = await productData.findById(item.product_id).lean();
      cartProduct.push({
        product: {
          id: product._id,
          title: product.title,
          imgSrc: product.imgSrc,
        },
        count: item.quantity,
        price: product.price * item.quantity,
      });
    }
    req.session.cartProduct = cartProduct;

    return res.json({
      success: true,
      numOfCartItems: req.session.count,
      data: {
        _id: req.session.cartId,
        totalCartPrice: req.session.totalCartPrice,
        products: req.session.cartProduct,
      },
    });
  } catch (error) {
   return res.status(500).json({ success: false, message: "Something went wrong!", error });
  }
});

app.get("/registration", (req, res) => res.json({ message: "Welcome, please register" }));

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone, rePassword, confirm_password } = req.body;

    const confirmPass = confirm_password || rePassword;

    if (password !== confirmPass) {
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    }

    const existingUser = await cusData.findOne({ email });
    if (existingUser) {
      const token = jwt.sign({ success: "false" }, "jwtSecretKey", { expiresIn: "1d" });
      return res.status(400).json({ success: false, message: "Email already exists", token });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await new cusData({ name, email, password: hashedPassword, phone }).save();

    const token = jwt.sign({ success: "true", userId: user._id }, "jwtSecretKey", { expiresIn: "1d" });
    console.log("User shehab registered successfully")
    return res.status(201).json({ success: true, message: "User registered successfully", token });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    const token = jwt.sign({ success: "false" }, "jwtSecretKey", { expiresIn: "1d" });
    res.status(500).json({ success: false, message: "Something went wrong!", token });
  }
});

app.post("/login", async (req, res) => {
  try {
    if (req.body.email === "Admin1@gmail.com" && req.body.password === "Admin1") {
      req.session.regenerate(err => {
        if (err) return res.status(500).json({ success: false, message: "Failed to regenerate session" });
        
        req.session.isAdmin = true;
        const token = jwt.sign({ success:"true", status:"Admin" }, "jwtSecretKey", { expiresIn: "1d" });
        return res.json({ success: true, role: "admin", name: "Admin", token });
      });
      return;
    }

    const user = await cusData.findOne({ email: req.body.email });
    if (!user) {
      const token = jwt.sign({ success:"false" }, "jwtSecretKey", { expiresIn: "1d" });
      return res.status(400).json({ success: false, message: "Invalid email or password", token });
    }

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) {
      const token = jwt.sign({ success:"false" }, "jwtSecretKey", { expiresIn: "1d" });
      return res.status(400).json({ success: false, message: "Invalid email or password", token });
    }

    req.session.regenerate(err => {
      if (err) return res.status(500).json({ success: false, message: "Failed to regenerate session" });

      req.session.userId = user._id;
      req.session.userName = user.name;

      const token = jwt.sign({ userId: user._id, status:"user" }, "jwtSecretKey", { expiresIn: "1d" });
      res.json({ success: true, role: "user", name: user.name, token });
    });

  } catch (error) {
    console.error(error);
    const token = jwt.sign({ success:"false" }, "jwtSecretKey", { expiresIn: "1d" });
    res.status(500).json({ success: false, message: "Something went wrong!", token });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

mongoose.connect(pathDB)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("DB Error:", err));

/**
 http://localhost:5000
 */
