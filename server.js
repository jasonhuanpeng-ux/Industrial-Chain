// server.js
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// 读取 JSON 数据
const productsFilePath = path.join(__dirname, 'data', 'products.json');
let products = [];

// 简单同步读取（课程项目足够用）
try {
  const raw = fs.readFileSync(productsFilePath, 'utf-8');
  products = JSON.parse(raw);
} catch (err) {
  console.error('Failed to load products.json:', err);
}

// 静态资源：public 目录
app.use(express.static(path.join(__dirname, 'public')));

// API: 获取全部产品或按类别过滤
// GET /api/products
// GET /api/products?category=welded
app.get('/api/products', (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(products);
});

// API: 按 id 获取单个产品
// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Industrial Chain Catalog server running at http://localhost:${PORT}`);
});
