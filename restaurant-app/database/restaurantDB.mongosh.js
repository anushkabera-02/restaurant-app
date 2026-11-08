// Run: docker exec -i restaurant-mongo mongosh < database/restaurantDB.mongosh.js
use("restaurantDB");

// CREATE (prices in Indian rupees)
db.menu.deleteMany({});
db.menu.insertMany([
  { name: "Garlic Bread", description: "Toasted loaf with garlic butter and herbs", price: 150, category: "Starters", veg: true },
  { name: "Chicken Wings", description: "Tandoori-spiced wings, grilled until charred and juicy", price: 280, category: "Starters", veg: false },
  { name: "Spring Rolls", description: "Crisp rolls filled with vegetables, served with chilli sauce", price: 180, category: "Starters", veg: true },
  { name: "French Fries", description: "Golden fries with a pinch of salt", price: 130, category: "Starters", veg: true },
  { name: "Classic Burger", description: "Soft bun, vegetable patty, lettuce, tomato and house sauce", price: 190, category: "Pizza & Burgers", veg: true },
  { name: "Fried Chicken Burger", description: "Crispy fried chicken fillet with spicy mayo and slaw", price: 230, category: "Pizza & Burgers", veg: false },
  { name: "Margherita Pizza", description: "Tomato, mozzarella and basil. Veg or non-veg topping on request", price: 260, category: "Pizza & Burgers", veg: true },
  { name: "American Veg Pizza", description: "Loaded with capsicum, onion, sweet corn and olives", price: 340, category: "Pizza & Burgers", veg: true },
  { name: "Tandoori Roti", description: "Whole wheat roti from the tandoor, plain or butter", price: 35, category: "Breads", veg: true },
  { name: "Naan", description: "Soft leavened bread baked in the tandoor, plain or butter", price: 60, category: "Breads", veg: true },
  { name: "Lachha Paratha", description: "Flaky multi-layered whole wheat flatbread", price: 70, category: "Breads", veg: true },
  { name: "Butter Chicken", description: "Tender chicken in a creamy tomato and butter gravy", price: 380, category: "Curries & Gravies", veg: false },
  { name: "Chicken Tikka Masala", description: "Grilled chicken tikka simmered in spiced masala gravy", price: 360, category: "Curries & Gravies", veg: false },
  { name: "Paneer Butter Masala", description: "Cottage cheese in a rich tomato and cashew gravy", price: 320, category: "Curries & Gravies", veg: true },
  { name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream and butter", price: 280, category: "Curries & Gravies", veg: true },
  { name: "Vegetable Korma", description: "Seasonal vegetables in a mild coconut and cashew sauce", price: 290, category: "Curries & Gravies", veg: true },
  { name: "Chocolate Brownie", description: "Warm walnut brownie with chocolate and caramel", price: 150, category: "Desserts", veg: true },
  { name: "Ice Cream Scoop", description: "Creamy scoop in your choice of flavour", price: 90, category: "Desserts", veg: true },
  { name: "Cheesecake", description: "Baked cheesecake on a buttery biscuit base", price: 220, category: "Desserts", veg: true },
  { name: "Tiramisu", description: "Coffee-soaked sponge layered with mascarpone cream", price: 240, category: "Desserts", veg: true },
  { name: "Soft Drinks", description: "Chilled cola, lemon-lime or orange soda", price: 60, category: "Drinks", veg: true },
  { name: "Fresh Juices", description: "Pressed to order: orange, watermelon or pineapple", price: 120, category: "Drinks", veg: true },
  { name: "Coffee & Tea", description: "Hot filter coffee, masala chai or green tea", price: 80, category: "Drinks", veg: true },
  { name: "Bottled Water", description: "Packaged drinking water, 500 ml", price: 30, category: "Drinks", veg: true },
]);
db.customers.insertOne({ name: "Asha Patel", mobile: "9876543210", address: "12 Lake Road, Bhubaneswar" });
db.orders.insertOne({ customerName: "Asha Patel", mobile: "9876543210", foodItem: "Paneer Butter Masala",
  quantity: 2, address: "12 Lake Road, Bhubaneswar", totalAmount: 640, createdAt: new Date() });

// READ
printjson(db.menu.find({ category: "Curries & Gravies" }).toArray());
printjson(db.menu.find({ veg: true, price: { $lt: 200 } }).toArray());
printjson(db.orders.find({ mobile: "9876543210" }).toArray());

// UPDATE
db.menu.updateOne({ name: "Garlic Bread" }, { $set: { price: 160 } });
db.orders.updateOne({ mobile: "9876543210" }, { $set: { quantity: 3, totalAmount: 960 } });

// DELETE
db.orders.deleteOne({ mobile: "9876543210" });
db.customers.deleteOne({ mobile: "9876543210" });
printjson(db.getCollectionNames());
