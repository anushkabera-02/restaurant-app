// Built-in menu used when the backend is offline (same items as backend/seed.js).
export const CATEGORIES = ["All", "Starters", "Pizza & Burgers", "Breads", "Curries & Gravies", "Desserts", "Drinks"];

export const fallbackMenu = [
  { _id: "1", name: "Garlic Bread", description: "Toasted loaf with garlic butter and herbs", price: 150, category: "Starters", veg: true, image: "https://www.mygingergarlickitchen.com/wp-content/uploads/2021/08/garlic-bread-2.jpg" },
  { _id: "2", name: "Chicken Wings", description: "Tandoori-spiced wings, grilled until charred and juicy", price: 280, category: "Starters", veg: false, image: "https://thechutneylife.com/wp-content/uploads/2018/01/Tandoori-Wings-17-scaled.jpg" },
  { _id: "3", name: "Spring Rolls", description: "Crisp rolls filled with vegetables, served with chilli sauce", price: 180, category: "Starters", veg: true, image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/01/Spring-Roll-Recipe.jpg" },
  { _id: "4", name: "French Fries", description: "Golden fries with a pinch of salt", price: 130, category: "Starters", veg: true, image: "https://detoxinista.com/wp-content/uploads/2021/03/best-homemade-fries.jpg" },
  { _id: "5", name: "Classic Burger", description: "Soft bun, vegetable patty, lettuce, tomato and house sauce", price: 190, category: "Pizza & Burgers", veg: true, image: "https://homefoodie.com.ph/uploads/2024/CLASSIC%20BURGER.jpg" },
  { _id: "6", name: "Fried Chicken Burger", description: "Crispy fried chicken fillet with spicy mayo and slaw", price: 230, category: "Pizza & Burgers", veg: false, image: "https://flaevor.com/wp-content/uploads/2022/04/SambalFriedChickenBurger.jpg" },
  { _id: "7", name: "Margherita Pizza", description: "Tomato, mozzarella and basil. Veg or non-veg topping on request", price: 260, category: "Pizza & Burgers", veg: true, image: "https://safrescobaldistatic.blob.core.windows.net/media/2022/11/PIZZA-MARGHERITA.jpg" },
  { _id: "8", name: "American Veg Pizza", description: "Loaded with capsicum, onion, sweet corn and olives", price: 340, category: "Pizza & Burgers", veg: true, image: "https://cdn2.clevup.in/301880/ChatGPTImageJul29202603_08_43PM-1785317940839.png?format=webp" },
  { _id: "9", name: "Tandoori Roti", description: "Whole wheat roti from the tandoor, plain or butter", price: 35, category: "Breads", veg: true, image: "https://skydecklounge.in/wp-content/uploads/2022/01/Tandoori-Roti-Butter.jpg" },
  { _id: "10", name: "Naan", description: "Soft leavened bread baked in the tandoor, plain or butter", price: 60, category: "Breads", veg: true, image: "https://www.cookwithmanali.com/wp-content/uploads/2018/09/Garlic-Naan.jpg" },
  { _id: "11", name: "Lachha Paratha", description: "Flaky multi-layered whole wheat flatbread", price: 70, category: "Breads", veg: true, image: "https://www.whiskaffair.com/wp-content/uploads/2020/06/Lachha-Paratha-2-1.jpg" },
  { _id: "12", name: "Butter Chicken", description: "Tender chicken in a creamy tomato and butter gravy", price: 380, category: "Curries & Gravies", veg: false },
  { _id: "13", name: "Chicken Tikka Masala", description: "Grilled chicken tikka simmered in spiced masala gravy", price: 360, category: "Curries & Gravies", veg: false },
  { _id: "14", name: "Paneer Butter Masala", description: "Cottage cheese in a rich tomato and cashew gravy", price: 320, category: "Curries & Gravies", veg: true, image: "https://www.ruchiskitchen.com/wp-content/uploads/2020/12/Paneer-butter-masala-recipe-7.jpg" },
  { _id: "15", name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream and butter", price: 280, category: "Curries & Gravies", veg: true, image: "https://www.funfoodfrolic.com/wp-content/uploads/2023/04/Dal-Makhani-Blog.jpg" },
  { _id: "16", name: "Vegetable Korma", description: "Seasonal vegetables in a mild coconut and cashew sauce", price: 290, category: "Curries & Gravies", veg: true, image: "https://www.noracooks.com/wp-content/uploads/2024/08/vegetable-korma-4.jpg" },
  { _id: "17", name: "Chocolate Brownie", description: "Warm walnut brownie with chocolate and caramel", price: 150, category: "Desserts", veg: true, image: "https://vanillatrails.com/wp-content/uploads/2024/11/IMG-20241113-WA0004-3-1.jpg" },
  { _id: "18", name: "Ice Cream Scoop", description: "Creamy scoop in your choice of flavour", price: 90, category: "Desserts", veg: true },
  { _id: "19", name: "Cheesecake", description: "Baked cheesecake on a buttery biscuit base", price: 220, category: "Desserts", veg: true, image: "https://www.jocooks.com/wp-content/uploads/2022/10/cheesecake-1.jpg" },
  { _id: "20", name: "Tiramisu", description: "Coffee-soaked sponge layered with mascarpone cream", price: 240, category: "Desserts", veg: true, image: "https://www.cookingclassy.com/wp-content/uploads/2022/08/tiramisu-17.jpg" },
  { _id: "21", name: "Soft Drinks", description: "Chilled cola, lemon-lime or orange soda", price: 60, category: "Drinks", veg: true },
  { _id: "22", name: "Fresh Juices", description: "Pressed to order: orange, watermelon or pineapple", price: 120, category: "Drinks", veg: true },
  { _id: "23", name: "Coffee & Tea", description: "Hot filter coffee, masala chai or green tea", price: 80, category: "Drinks", veg: true },
  { _id: "24", name: "Bottled Water", description: "Packaged drinking water, 500 ml", price: 30, category: "Drinks", veg: true },
];

// Drawn picture (used when a dish has no photo) and background colour for each dish
const BY_NAME = {
  "Garlic Bread": { kind: "bread", tint: "#FFE9B0" },
  "Chicken Wings": { kind: "plate", tint: "#FFD9A8" },
  "Spring Rolls": { kind: "plate", tint: "#E3F0C8" },
  "French Fries": { kind: "plate", tint: "#FFEFA8" },
  "Classic Burger": { kind: "burger", tint: "#FFD9A8" },
  "Fried Chicken Burger": { kind: "burger", tint: "#FFC8BD" },
  "Margherita Pizza": { kind: "pizza", tint: "#FFC8BD" },
  "American Veg Pizza": { kind: "pizza", tint: "#E3F0C8" },
  "Tandoori Roti": { kind: "bread", tint: "#FFEFA8" },
  "Naan": { kind: "bread", tint: "#FFE9B0" },
  "Lachha Paratha": { kind: "bread", tint: "#FFD9A8" },
  "Butter Chicken": { kind: "bowl", tint: "#FFC8BD" },
  "Chicken Tikka Masala": { kind: "bowl", tint: "#FFD9A8" },
  "Paneer Butter Masala": { kind: "bowl", tint: "#FFD9A8" },
  "Dal Makhani": { kind: "bowl", tint: "#E8D2C0" },
  "Vegetable Korma": { kind: "bowl", tint: "#E3F0C8" },
  "Chocolate Brownie": { kind: "cake", tint: "#E8D2C0" },
  "Ice Cream Scoop": { kind: "icecream", tint: "#FFC9D5" },
  "Cheesecake": { kind: "cake", tint: "#FFE9B0" },
  "Tiramisu": { kind: "cake", tint: "#E8D2C0" },
  "Soft Drinks": { kind: "glass", tint: "#FFC8BD" },
  "Fresh Juices": { kind: "glass", tint: "#FFE2A0" },
  "Coffee & Tea": { kind: "cup", tint: "#E8D2C0" },
  "Bottled Water": { kind: "glass", tint: "#CFE6F5" },
};

export const vegInfo = (name) => BY_NAME[name] || { kind: "plate", tint: "#E8F1DA" };
export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
