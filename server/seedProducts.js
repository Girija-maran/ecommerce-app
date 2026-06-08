require('dotenv').config();
const sequelize = require('./config/db');
const Product = require('./models/Product');

const products = [
  // Electronics
  { name: 'iPhone 15', category: 'Electronics', price: 79999, stock: 10, description: 'Latest Apple iPhone 15 with A16 chip', imageUrl: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?w=300' },
  { name: 'Samsung TV 55 inch', category: 'Electronics', price: 49999, stock: 5, description: '4K Smart LED TV', imageUrl: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?w=300' },
  { name: 'Laptop Dell Inspiron', category: 'Electronics', price: 65000, stock: 8, description: 'Dell Inspiron 15 with Intel i5', imageUrl: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?w=300' },
  { name: 'Sony Headphones', category: 'Electronics', price: 4999, stock: 20, description: 'Wireless noise cancelling headphones', imageUrl: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?w=300' },
  { name: 'Canon Camera', category: 'Electronics', price: 35000, stock: 7, description: 'DSLR Camera 24MP', imageUrl: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?w=300' },

  // Clothing
  { name: "Men's T-Shirt", category: 'Clothing', price: 599, stock: 50, description: 'Premium cotton t-shirt', imageUrl: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=300' },
  { name: "Women's Dress", category: 'Clothing', price: 1299, stock: 30, description: 'Elegant casual dress', imageUrl: 'https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg?w=300' },
  { name: 'Sports Shoes', category: 'Clothing', price: 2499, stock: 25, description: 'Nike running shoes', imageUrl: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?w=300' },
  { name: 'Denim Jacket', category: 'Clothing', price: 1899, stock: 15, description: 'Classic blue denim jacket', imageUrl: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?w=300' },
  { name: 'Winter Hoodie', category: 'Clothing', price: 999, stock: 40, description: 'Warm fleece hoodie', imageUrl: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?w=300' },

  // Books
  { name: 'Atomic Habits', category: 'Books', price: 399, stock: 30, description: 'Build good habits by James Clear', imageUrl: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?w=300' },
  { name: 'Rich Dad Poor Dad', category: 'Books', price: 299, stock: 25, description: 'Personal finance by Robert Kiyosaki', imageUrl: 'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?w=300' },
  { name: 'The Alchemist', category: 'Books', price: 249, stock: 35, description: 'Paulo Coelho bestseller', imageUrl: 'https://images.pexels.com/photos/1926988/pexels-photo-1926988.jpeg?w=300' },
  { name: 'Deep Work', category: 'Books', price: 349, stock: 20, description: 'Focus for success by Cal Newport', imageUrl: 'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?w=300' },
  { name: 'Zero to One', category: 'Books', price: 449, stock: 15, description: 'Startup secrets by Peter Thiel', imageUrl: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=300' },

  // Food
  { name: 'Organic Honey', category: 'Food', price: 299, stock: 100, description: 'Pure organic forest honey', imageUrl: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?w=300' },
  { name: 'Green Tea Pack', category: 'Food', price: 199, stock: 80, description: 'Premium Darjeeling green tea', imageUrl: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?w=300' },
  { name: 'Almonds 500g', category: 'Food', price: 499, stock: 60, description: 'Premium California almonds', imageUrl: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?w=300' },
  { name: 'Dark Chocolate', category: 'Food', price: 149, stock: 120, description: '70% dark chocolate bar', imageUrl: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?w=300' },
  { name: 'Olive Oil 1L', category: 'Food', price: 599, stock: 45, description: 'Extra virgin olive oil', imageUrl: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking.jpg?w=300' },
];

const seedDB = async () => {
  try {
    await sequelize.sync();
    await Product.bulkCreate(products);
    console.log('✅ 20 products added successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding products:', err.message);
    process.exit(1);
  }
};

seedDB();