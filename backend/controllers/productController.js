const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).send(product);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) {
      return res.status(404).send();
    }
    res.send(product);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).send();
    }
    res.send(product);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};


    if (search) {
      
      console.log('Original search query:', search);
      
      const normalizedSearch = search
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, ' ')
        .trim();
        
      console.log('Normalized search query:', normalizedSearch);
      
  
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } }, 
          { category: { $regex: search, $options: 'i' } },
          { "details.mainStoneType": { $regex: search, $options: 'i' } },

          { name: { $regex: normalizedSearch, $options: 'i' } },
          { category: { $regex: normalizedSearch, $options: 'i' } },
          { "details.mainStoneType": { $regex: normalizedSearch, $options: 'i' } }
        ]
      };
    }

    const products = await Product.find(query);
    console.log(`Found ${products.length} products matching search criteria`);
    res.send(products);
  } catch (error) {
    console.error('Error in product search:', error);
    res.status(500).send(error);
  } 
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).send();
    }
    res.send(product);
  } catch (error) {
    res.status(500).send(error);
  }
};