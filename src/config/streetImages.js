// ========================================
// 📚 CITATION
// ========================================
// This survey platform was initially developed for:
// Yang, S., Chong, A., Liu, P., & Biljecki, F. (2025). 
// Thermal comfort in sight: Thermal affordance and its visual assessment for sustainable streetscape design. 
// Building and Environment, 112569. Elsevier.

// ⚠️ CRITICAL: YOU MUST REPLACE THIS WITH YOUR OWN DATA!
// The data below is just an EXAMPLE - replace with your own Supabase URL and image filenames

// 🔧 STEP 1: Replace with YOUR Supabase project URL
// Example format: https://YOUR-PROJECT-ID.supabase.co/storage/v1/object/public/street-images
const SUPABASE_STORAGE_URL = "https://zwwfalkxtzrwabfofhr.supabase.co/storage/v1/object/public/street-images";

// 🔧 STEP 2: Replace with YOUR actual uploaded image filenames
// Example filenames shown below - replace with your own image names
const imageFilenames = [
  "3_113.896009_22.571401.jpg",
  "30_114.034388_22.529360.jpg",
  "31_114.034560_22.529273.jpg",
  "34_114.034841_22.528972.jpg",
  "35_114.033840_22.529449.jpg",
  "36_114.033737_22.529296.jpg",
  "37_114.033635_22.529144.jpg",
  "38_114.034938_22.529092.jpg",
  "4_113.896009_22.571737.jpg",
  "40_114.034313_22.529163.jpg",
  "41_114.034409_22.529319.jpg",
  "43_114.020729_22.553337.jpg",
  "44_114.020588_22.553213.jpg",
  "45_114.020448_22.553089.jpg",
  "46_114.020307_22.552965.jpg",
  "47_114.020163_22.552845.jpg",
  "48_114.020015_22.552728.jpg",
  "49_114.019850_22.552653.jpg",
  "5_113.896144_22.571606.jpg",
  "6_113.896235_22.571591.jpg",
  "69_114.021103_22.553570.jpg",
  "7_113.896102_22.571724.jpg",
  "70_114.021038_22.553610.jpg",
  "8_113.895750_22.570987.jpg",
  "9_113.895955_22.571145.jpg"
  // ✅ 已更新为你的25个街景图片文件名
  // 这些图片已上传到 Supabase Storage
];

// 🔧 STEP 3: Automatically generate full URLs (no need to edit this part)
export const streetImages = imageFilenames.map(filename => `${SUPABASE_STORAGE_URL}/${filename}`);


// Function to get random images for questions
export function getRandomImages(questionName, count = 4) {
  let images = [...streetImages];
  let result = [];
  
  for (let i = 0; i < Math.min(count, images.length); i++) {
    const randomIndex = Math.floor(Math.random() * images.length);
    const imageUrl = typeof images[randomIndex] === 'string' 
      ? images[randomIndex] 
      : images[randomIndex].url;
    
    const imageName = imageUrl.split('/').pop();
    
    result.push({
      value: imageName,
      imageLink: imageUrl
    });
    
    images.splice(randomIndex, 1);
  }
  
  return result;
} 