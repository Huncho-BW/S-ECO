import fs from "fs";


// --- Upload video controller ---
export const uploadVideo = (req, res) => {
  console.log("TEXT FIELDS:", req.body);
  console.log("FILE:", req.files);

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "No video uploaded" });
  }

  
  const {  title, caption, location, whoCanWatch, comment, uploadType  } = req.body;

const videoData = req.files.map((file) => ({
  file: {
      filename: file.filename,
      path: file.path,
      size: file.size,
      mimetype: file.mimetype
    },
    meta: {
     title, caption, location, whoCanWatch, comment, uploadType
    },

    uploadedAt: new Date().toISOString(),

  
      }));
  
   
  // --- Read existing videos from JSON ---
  fs.readFile("videos.json", "utf-8", (err, data) =>{

    let videos = [];
    if(!err && data) {
      try {
        videos = JSON.parse(data)
      } catch (error) {
        videos = [];
         console.error("Error reading videos.json:", error);
      }
    }
           // --- Push new video ---
  videos.push(...videoData);

   // --- Save back to JSON file ---
  fs.writeFile("videos.json", JSON.stringify(videos, null, 2),(err) =>{
    if(err){
      return res.status(500).json({ message: "Failed to save video" });
    }
     console.log("All videos:", videos);
    // --- Send response ---
  res.json({
    message: "Video and data saved successfully",
    data: videoData,
    allVideos: videos
    
  });
  });

  

 
  })

 

 
};

// --- Get all videos controller ---
export const getAllVideos = (req, res) => {

  fs.readFile("videos.json", "utf-8", (err, data) => {
    let videos = [];

    if(!err && data){
      try {
        videos = JSON.parse(data);
      } catch (error) {
        videos = [];
         console.error("Error reading videos.json:", error);
      }
    }

     console.log("All videos:", videos);

     res.json({
    message: "All videos fetched successfully",
    allVideos: videos
  });

 
   
  })
  

 

};
