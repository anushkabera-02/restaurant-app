const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Menu = require("../models/MenuItem");
const Order = require("../models/Order");
const Reservation = require("../models/Reservation");
const ContactMessage = require("../models/ContactMessage");
const seedItems = require("../seed");
const { protect, getJwtSecret } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

function mockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test("seed data contains 24 valid menu items", () => {
  assert.equal(Array.isArray(seedItems), true);
  assert.equal(seedItems.length, 24);
  for (const item of seedItems) {
    const doc = new Menu(item);
    const err = doc.validateSync();
    assert.equal(err, undefined, `Seed item failed validation: ${item.name}`);
  }
});

test("User schema validates email and password requirements", () => {
  const invalid = new User({ name: "A", email: "bad-email", password: "123" });
  const err = invalid.validateSync();
  assert.ok(err);
  assert.ok(err.errors.name);
  assert.ok(err.errors.email);
  assert.ok(err.errors.password);

  const valid = new User({
    name: "Asha Patel",
    email: "asha@example.com",
    password: "Password@123",
  });
  assert.equal(valid.validateSync(), undefined);
  assert.equal(valid.role, "customer");
});

test("User.comparePassword verifies bcrypt password hashes", async () => {
  const plain = "SecretPass@2026";
  const hash = await bcrypt.hash(plain, 10);
  assert.notEqual(hash, plain);

  const user = new User({ name: "Test User", email: "u@example.com", password: hash });
  assert.equal(await user.comparePassword(plain), true);
  assert.equal(await user.comparePassword("wrong-password"), false);
});

test("Order, Reservation, and ContactMessage schemas validate payloads", () => {
  const order = new Order({
    customerName: "Asha Patel",
    mobile: "9876543210",
    address: "12 Lake Road, Bhubaneswar",
    items: [{ name: "Naan", price: 60, quantity: 2 }],
    totalAmount: 120,
  });
  assert.equal(order.validateSync(), undefined);
  assert.equal(order.status, "Pending");

  const badReservation = new Reservation({
    name: "Guest",
    email: "guest@example.com",
    mobile: "9876543210",
    date: "2026-12-10",
    timeSlot: "07:30 PM",
    guests: 0,
  });
  assert.ok(badReservation.validateSync()?.errors?.guests);

  const contact = new ContactMessage({
    name: "Visitor",
    email: "visitor@example.com",
    subject: "Feedback",
    message: "Great healthy food!",
  });
  assert.equal(contact.validateSync(), undefined);
  assert.equal(contact.status, "Unread");
});

test("Auth & Admin middleware enforce JWT presence and admin role", async () => {
  const reqNoAuth = { headers: {} };
  const resNoAuth = mockRes();
  let nextCalled = false;
  await protect(reqNoAuth, resNoAuth, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(resNoAuth.statusCode, 401);

  const reqBadToken = { headers: { authorization: "Bearer invalid.jwt.token" } };
  const resBadToken = mockRes();
  await protect(reqBadToken, resBadToken, () => {});
  assert.equal(resBadToken.statusCode, 401);

  const token = jwt.sign({ id: "123", role: "customer" }, getJwtSecret(), { expiresIn: "1h" });
  const decoded = jwt.verify(token, getJwtSecret());
  assert.equal(decoded.id, "123");

  const resCustomer = mockRes();
  let adminNext = false;
  requireAdmin({ user: { role: "customer" } }, resCustomer, () => {
    adminNext = true;
  });
  assert.equal(adminNext, false);
  assert.equal(resCustomer.statusCode, 403);

  const resAdmin = mockRes();
  requireAdmin({ user: { role: "admin" } }, resAdmin, () => {
    adminNext = true;
  });
  assert.equal(adminNext, true);
});
