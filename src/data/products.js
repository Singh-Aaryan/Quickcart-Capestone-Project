// price = selling price (₹), mrp = printed MRP (₹), unit = pack size as sold on quick-commerce apps.
// `image` is optional: when missing or when it fails to load, a clean emoji tile is shown instead,
// so a product never shows a wrong photo. Put your own pack-shot URL in `image` to override.
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

const products = [
  // ---------- Fruits ----------
  { id: 1, name: "Apple Shimla", unit: "4 pcs (approx. 500 g)", price: 89, mrp: 110, category: "Fruits", emoji: "🍎", image: u("photo-1567306226416-28f0efdc88ce") },
  { id: 2, name: "Banana Robusta", unit: "6 pcs (approx. 700 g)", price: 42, mrp: 50, category: "Fruits", emoji: "🍌", image: u("photo-1603833665858-e61d17a86224") },
  { id: 3, name: "Orange Nagpur", unit: "500 g", price: 59, mrp: 70, category: "Fruits", emoji: "🍊", image: u("photo-1547514701-42782101795e") },
  { id: 4, name: "Green Grapes Seedless", keyword: "green,grapes", unit: "500 g", price: 69, mrp: 90, category: "Fruits", emoji: "🍇" },
  { id: 5, name: "Watermelon", keyword: "watermelon", unit: "1 pc (approx. 2 kg)", price: 79, mrp: 99, category: "Fruits", emoji: "🍉" },
  { id: 6, name: "Pomegranate", keyword: "pomegranate", unit: "2 pcs (approx. 450 g)", price: 95, mrp: 120, category: "Fruits", emoji: "🍎" },

  // ---------- Vegetables ----------
  { id: 7, name: "Tomato Hybrid", unit: "500 g", price: 22, mrp: 28, category: "Vegetables", emoji: "🍅", image: u("photo-1546094096-0df4bcaaa337") },
  { id: 8, name: "Potato", unit: "1 kg", price: 38, mrp: 45, category: "Vegetables", emoji: "🥔", image: u("photo-1518977676601-b53f82aba655") },
  { id: 9, name: "Onion", unit: "1 kg", price: 42, mrp: 50, category: "Vegetables", emoji: "🧅", image: u("photo-1508747703725-719777637510") },
  { id: 10, name: "Green Capsicum", keyword: "capsicum", unit: "250 g", price: 24, mrp: 30, category: "Vegetables", emoji: "🫑" },
  { id: 11, name: "Carrot Orange", keyword: "carrot", unit: "500 g", price: 29, mrp: 36, category: "Vegetables", emoji: "🥕" },
  { id: 12, name: "Coriander Leaves", keyword: "coriander", unit: "100 g", price: 12, mrp: 15, category: "Vegetables", emoji: "🌿" },

  // ---------- Dairy & Eggs ----------
  { id: 13, name: "Amul Taaza Toned Milk", keyword: "milk", unit: "500 ml pouch", price: 29, mrp: 29, category: "Dairy & Eggs", emoji: "🥛" },
  { id: 14, name: "Amul Butter Pasteurised", unit: "100 g", price: 58, mrp: 62, category: "Dairy & Eggs", emoji: "🧈", image: u("photo-1589985270826-4b7bb135bc9d") },
  { id: 15, name: "Amul Processed Cheese Slices", unit: "10 slices (200 g)", price: 135, mrp: 150, category: "Dairy & Eggs", emoji: "🧀", image: u("photo-1486297678162-eb2a19b0a32d") },
  { id: 16, name: "Farm Fresh White Eggs", keyword: "eggs", unit: "6 pcs", price: 48, mrp: 54, category: "Dairy & Eggs", emoji: "🥚" },
  { id: 17, name: "Amul Masti Dahi", keyword: "yogurt", unit: "400 g cup", price: 35, mrp: 38, category: "Dairy & Eggs", emoji: "🥣" },
  { id: 18, name: "Amul Fresh Paneer", keyword: "paneer", unit: "200 g", price: 92, mrp: 100, category: "Dairy & Eggs", emoji: "🧀" },

  // ---------- Bakery ----------
  { id: 19, name: "Britannia Sandwich Bread", unit: "400 g", price: 45, mrp: 50, category: "Bakery", emoji: "🍞", image: u("photo-1509440159596-0249088772ff") },
  { id: 20, name: "Brown Bread", keyword: "brown,bread", unit: "400 g", price: 55, mrp: 60, category: "Bakery", emoji: "🍞" },
  { id: 21, name: "Pav", keyword: "bread,rolls", unit: "8 pcs", price: 30, mrp: 35, category: "Bakery", emoji: "🥖" },
  { id: 22, name: "Britannia Rusk", keyword: "rusk,toast", unit: "300 g", price: 58, mrp: 65, category: "Bakery", emoji: "🥐" },

  // ---------- Snacks ----------
  { id: 23, name: "Lay's India's Magic Masala", keyword: "potato,chips", unit: "52 g", price: 20, mrp: 20, category: "Snacks", emoji: "🥔" },
  { id: 24, name: "Kurkure Masala Munch", keyword: "corn,snack", unit: "90 g", price: 20, mrp: 20, category: "Snacks", emoji: "🌽" },
  { id: 25, name: "Parle-G Gold Biscuits", keyword: "biscuits", unit: "200 g", price: 35, mrp: 40, category: "Snacks", emoji: "🍪" },
  { id: 26, name: "Cadbury Dairy Milk", unit: "50 g", price: 50, mrp: 50, category: "Snacks", emoji: "🍫", image: u("photo-1511381939415-e44015466834") },
  { id: 27, name: "Haldiram's Aloo Bhujia", keyword: "bhujia,snack", unit: "200 g", price: 55, mrp: 60, category: "Snacks", emoji: "🥨" },
  { id: 28, name: "Maggi 2-Minute Noodles", keyword: "instant,noodles", unit: "70 g", price: 14, mrp: 14, category: "Snacks", emoji: "🍜" },

  // ---------- Beverages ----------
  { id: 29, name: "Real Fruit Power Orange Juice", keyword: "orange,juice", unit: "1 L", price: 115, mrp: 125, category: "Beverages", emoji: "🧃" },
  { id: 30, name: "Coca-Cola", keyword: "cola", unit: "750 ml", price: 40, mrp: 40, category: "Beverages", emoji: "🥤" },
  { id: 31, name: "Tata Tea Gold", keyword: "tea,leaves", unit: "250 g", price: 155, mrp: 170, category: "Beverages", emoji: "🍵" },
  { id: 32, name: "Nescafe Classic Coffee", keyword: "instant,coffee", unit: "50 g jar", price: 175, mrp: 190, category: "Beverages", emoji: "☕" },
  { id: 33, name: "Bisleri Mineral Water", keyword: "water,bottle", unit: "1 L", price: 20, mrp: 20, category: "Beverages", emoji: "💧" },

  // ---------- Staples ----------
  { id: 34, name: "India Gate Basmati Rice", keyword: "basmati,rice", unit: "1 kg", price: 135, mrp: 155, category: "Staples", emoji: "🍚" },
  { id: 35, name: "Aashirvaad Shudh Atta", keyword: "wheat,flour", unit: "5 kg", price: 255, mrp: 285, category: "Staples", emoji: "🌾" },
  { id: 36, name: "Toor Dal", keyword: "toor,dal", unit: "1 kg", price: 165, mrp: 185, category: "Staples", emoji: "🫘" },
  { id: 37, name: "Fortune Sunlite Sunflower Oil", keyword: "sunflower,oil", unit: "1 L pouch", price: 135, mrp: 150, category: "Staples", emoji: "🛢️" },
  { id: 38, name: "Tata Salt", keyword: "salt", unit: "1 kg", price: 28, mrp: 28, category: "Staples", emoji: "🧂" },
  { id: 39, name: "Madhur Sugar", keyword: "sugar", unit: "1 kg", price: 52, mrp: 58, category: "Staples", emoji: "🍬" },
  { id: 40, name: "Barilla Penne Pasta", keyword: "penne,pasta", unit: "500 g", price: 149, mrp: 175, category: "Staples", emoji: "🍝" },

  // ---------- Personal Care ----------
  { id: 41, name: "Colgate Strong Teeth Toothpaste", keyword: "toothpaste", unit: "200 g", price: 109, mrp: 120, category: "Personal Care", emoji: "🪥" },
  { id: 42, name: "Dove Cream Beauty Bathing Bar", keyword: "soap,bar", unit: "3 x 100 g", price: 215, mrp: 250, category: "Personal Care", emoji: "🧼" },
  { id: 43, name: "Dettol Original Handwash", keyword: "handwash", unit: "200 ml", price: 99, mrp: 115, category: "Personal Care", emoji: "🧴" },
];

export default products;
