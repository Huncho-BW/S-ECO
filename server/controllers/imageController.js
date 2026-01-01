import fs from "fs";
import path from "path"
import sharp from "sharp"

export const uploadProduct = (req, res) => {
  console.log("TEXT FIELDS:", req.body);
  console.log("FILES:", req.files); // <- multiple files

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "No Product Images uploaded" });

    
  }

  // Destructure other fields
  const {
    description,
    product,
    categories,
    subCategories,
    price,
    condi,
    location,
    sell,
    email,
    option,
    text,
    delivery,
    tel,
  } = req.body;

  // Map all uploaded files
  const uploadedFiles = req.files.map((file) => ({
    filename: file.filename,
    path: file.path,
    size: file.size,
    mimetype: file.mimetype,
  }));

 const imageData = {
  files: uploadedFiles, // images for this product
  meta: {

    cate:{
     categories,

     subCate:{
       subCategories,
        listedProduct: {
      product,
      description,
      price,
      condi,
      location,
      sell,
      email,
      option,
      text,
      delivery,
      tel,
    },
    } ,

    },
    

   
  },
  uploadedAt: new Date().toISOString(),
};


  // Read existing productListing.json
  let productList = [];
  try {
    const raw = fs.readFileSync("productList.json");
    productList = JSON.parse(raw);
  } catch (error) {
    productList = [];
  }

  productList.push(imageData);

  // Save updated listing
  fs.writeFileSync("productList.json", JSON.stringify(productList, null, 2));

  res.json({
    message: "Product Listing saved successfully",
    data: imageData,
    allproductListing: productList,
  });

  console.log("All Product Listed:", productList);
};

export const  getResizingProductImage = async (req,res) => {
 const filename = decodeURIComponent(req.params.filename);
 const filePath =path.join( process.cwd(),"uploadedProductListed",filename);

 if(!fs.existsSync(filePath)){
   return res.status(404).json({ message: "Image not found" });
 }
 const width = Number(req.query.w) || 300
 const height = Number(req.query.h) || 300

 res.set("Cache-Control", "public, max-age=86400");
  res.type("image/jpeg");


 sharp(filePath)
  .resize(width, height, {
    fit: sharp.fit.cover,       // cover the given width & height
    position: sharp.strategy.entropy, // focus on the “interesting” part of the image
  })
  .jpeg({ quality: 80 })
  .pipe(res);

}

export const getAllProduct = (req, res) => {
  let productList = [];
  try {
    const raw = fs.readFileSync("productList.json");
    productList = JSON.parse(raw);
  } catch (err) {
    productList = [];
  }

  res.json({
    message: "All product Listing fetched successfully",
    allproductListing: productList,
  });

  console.log("All Product listed:", productList);
};


// TODO: Implement pagination for product listings
// - Currently, getAllProduct returns all products at once
// - For large datasets, this will slow down the app
// - Recommended: use query parameters like ?page=1&limit=20
// - Only return a subset of products per request
// - Can later combine with sorting or filtering

// TODO: Implement server-side caching for frequently requested product data
// - Currently, JSON file is read from disk on every request
// - For production, consider in-memory caching (e.g., Redis) or Node cache
// - This reduces disk reads and improves response time
// - Combine with cache headers to reduce client requests

// TODO: Use CDN for product images
// - Currently, images are served directly from server
// - For large apps, offload static images to CDN (Cloudflare, S3 + CloudFront)
// - Benefits: faster image delivery globally, reduced server load
// - Can combine CDN with dynamic resizing for multiple sizes
