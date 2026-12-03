const Menu = require("./models/MenuItem");
const User = require("./models/User");

// Menu items stored in restaurant.menu (prices in Indian rupees; edit freely).
// image: link to a photo (optional). If it is missing or fails, the app shows a drawn picture.
const menuItems = [
  { name: "Garlic Bread", description: "Toasted loaf with garlic butter and herbs", price: 150, category: "Starters", veg: true, image: "https://www.mygingergarlickitchen.com/wp-content/uploads/2021/08/garlic-bread-2.jpg" },
  { name: "Chicken Wings", description: "Tandoori-spiced wings, grilled until charred and juicy", price: 280, category: "Starters", veg: false, image: "https://thechutneylife.com/wp-content/uploads/2018/01/Tandoori-Wings-17-scaled.jpg" },
  { name: "Spring Rolls", description: "Crisp rolls filled with vegetables, served with chilli sauce", price: 180, category: "Starters", veg: true, image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/01/Spring-Roll-Recipe.jpg" },
  { name: "French Fries", description: "Golden fries with a pinch of salt", price: 130, category: "Starters", veg: true, image: "https://detoxinista.com/wp-content/uploads/2021/03/best-homemade-fries.jpg" },
  { name: "Classic Burger", description: "Soft bun, vegetable patty, lettuce, tomato and house sauce", price: 190, category: "Pizza & Burgers", veg: true, image: "https://homefoodie.com.ph/uploads/2024/CLASSIC%20BURGER.jpg" },
  { name: "Fried Chicken Burger", description: "Crispy fried chicken fillet with spicy mayo and slaw", price: 230, category: "Pizza & Burgers", veg: false, image: "https://flaevor.com/wp-content/uploads/2022/04/SambalFriedChickenBurger.jpg" },
  { name: "Margherita Pizza", description: "Tomato, mozzarella and basil. Veg or non-veg topping on request", price: 260, category: "Pizza & Burgers", veg: true, image: "https://safrescobaldistatic.blob.core.windows.net/media/2022/11/PIZZA-MARGHERITA.jpg" },
  { name: "American Veg Pizza", description: "Loaded with capsicum, onion, sweet corn and olives", price: 340, category: "Pizza & Burgers", veg: true, image: "https://cdn2.clevup.in/301880/ChatGPTImageJul29202603_08_43PM-1785317940839.png?format=webp" },
  { name: "Tandoori Roti", description: "Whole wheat roti from the tandoor, plain or butter", price: 35, category: "Breads", veg: true, image: "https://skydecklounge.in/wp-content/uploads/2022/01/Tandoori-Roti-Butter.jpg" },
  { name: "Naan", description: "Soft leavened bread baked in the tandoor, plain or butter", price: 60, category: "Breads", veg: true, image: "https://www.cookwithmanali.com/wp-content/uploads/2018/09/Garlic-Naan.jpg" },
  { name: "Lachha Paratha", description: "Flaky multi-layered whole wheat flatbread", price: 70, category: "Breads", veg: true, image: "https://www.whiskaffair.com/wp-content/uploads/2020/06/Lachha-Paratha-2-1.jpg" },
  { name: "Butter Chicken", description: "Tender chicken in a creamy tomato and butter gravy", price: 380, category: "Curries & Gravies", veg: false },
  { name: "Chicken Tikka Masala", description: "Grilled chicken tikka simmered in spiced masala gravy", price: 360, category: "Curries & Gravies", veg: false },
  { name: "Paneer Butter Masala", description: "Cottage cheese in a rich tomato and cashew gravy", price: 320, category: "Curries & Gravies", veg: true, image: "https://www.ruchiskitchen.com/wp-content/uploads/2020/12/Paneer-butter-masala-recipe-7.jpg" },
  { name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream and butter", price: 280, category: "Curries & Gravies", veg: true, image: "https://www.funfoodfrolic.com/wp-content/uploads/2023/04/Dal-Makhani-Blog.jpg" },
  { name: "Vegetable Korma", description: "Seasonal vegetables in a mild coconut and cashew sauce", price: 290, category: "Curries & Gravies", veg: true, image: "https://www.noracooks.com/wp-content/uploads/2024/08/vegetable-korma-4.jpg" },
  { name: "Chocolate Brownie", description: "Warm walnut brownie with chocolate and caramel", price: 150, category: "Desserts", veg: true, image: "https://vanillatrails.com/wp-content/uploads/2024/11/IMG-20241113-WA0004-3-1.jpg" },
  { name: "Ice Cream Scoop", description: "Creamy scoop in your choice of flavour", price: 90, category: "Desserts", veg: true },
  { name: "Cheesecake", description: "Baked cheesecake on a buttery biscuit base", price: 220, category: "Desserts", veg: true, image: "https://www.jocooks.com/wp-content/uploads/2022/10/cheesecake-1.jpg" },
  { name: "Tiramisu", description: "Coffee-soaked sponge layered with mascarpone cream", price: 240, category: "Desserts", veg: true, image: "https://www.cookingclassy.com/wp-content/uploads/2022/08/tiramisu-17.jpg" },
  { name: "Soft Drinks", description: "Chilled cola, lemon-lime or orange soda", price: 60, category: "Drinks", veg: true },
  { name: "Fresh Juices", description: "Pressed to order: orange, watermelon or pineapple", price: 120, category: "Drinks", veg: true },
  { name: "Coffee & Tea", description: "Hot filter coffee, masala chai or green tea", price: 80, category: "Drinks", veg: true },
  { name: "Bottled Water", description: "Packaged drinking water, 500 ml", price: 30, category: "Drinks", veg: true },
];

/**
 * Safely seeds initial menu items (only if the menu collection is empty)
 * and ensures a default admin account exists so Admin Dashboard can be tested immediately.
 */
async function seedDatabase({ forceMenuReset = false } = {}) {
  const existingCount = await Menu.countDocuments();
  if (forceMenuReset || existingCount === 0) {
    if (forceMenuReset) {
      await Menu.deleteMany({ name: { $nin: menuItems.map((x) => x.name) } });
    }
    await Promise.all(
      menuItems.map((item) =>
        Menu.updateOne({ name: item.name }, { $set: item }, { upsert: true })
      )
    );
    console.log(`Seeded ${menuItems.length} menu items.`);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@whatsfarefair.com").toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";
  const adminName = process.env.ADMIN_NAME || "Restaurant Admin";

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      mobile: "9999999999",
      address: "What's Fare Fair Kitchen",
      role: "admin",
    });
    console.log(`Seeded default admin account: ${adminEmail}`);
  }
}

module.exports = menuItems;
module.exports.seedDatabase = seedDatabase;
