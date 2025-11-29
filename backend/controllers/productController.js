const Product = require('../models/Product');

// @desc    Get all products with filters and pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    const { search, category, size, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    // Build query
    let query = {};

    // Search filter
    if (search) {
      query.$text = { $search: search };
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    // Size filter
    if (size) {
      query.sizes = size;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const products = await Product.find(query)
      .limit(limitNum)
      .skip(skip)
      .sort({ createdAt: -1 });

    // Get total count
    const total = await Product.countDocuments(query);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Seed products (for development)
// @route   POST /api/products/seed
// @access  Public (in production, this should be protected/removed)
exports.seedProducts = async (req, res) => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    const products = [
      {
        name: "Classic White T-Shirt",
        description: "Comfortable cotton t-shirt perfect for everyday wear. Made from 100% premium cotton.",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        category: "Men",
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        name: "Blue Denim Jacket",
        description: "Stylish denim jacket with a modern fit. Perfect for casual outings.",
        price: 89.99,
        imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500",
        category: "Men",
        sizes: ["M", "L", "XL"]
      },
      {
        name: "Black Slim Fit Jeans",
        description: "Premium quality slim fit jeans with stretch fabric for maximum comfort.",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
        category: "Men",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Red Hoodie",
        description: "Warm and cozy hoodie perfect for cold weather. Features front pocket and adjustable hood.",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
        category: "Men",
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        name: "Striped Polo Shirt",
        description: "Classic polo shirt with stripes. Perfect for smart casual occasions.",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
        category: "Men",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Floral Summer Dress",
        description: "Beautiful floral print summer dress. Light and comfortable for warm weather.",
        price: 69.99,
        imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Black Leather Jacket",
        description: "Genuine leather jacket with a sleek design. Perfect for adding edge to any outfit.",
        price: 199.99,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        category: "Women",
        sizes: ["S", "M", "L"]
      },
      {
        name: "White Blouse",
        description: "Elegant white blouse suitable for office or formal occasions.",
        price: 44.99,
        imageUrl: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "High-Waisted Jeans",
        description: "Trendy high-waisted jeans with a flattering fit. Made from stretch denim.",
        price: 64.99,
        imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Knit Sweater",
        description: "Cozy knit sweater perfect for layering. Available in multiple colors.",
        price: 54.99,
        imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Maxi Skirt",
        description: "Flowing maxi skirt perfect for any occasion. Comfortable and stylish.",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Kids Cartoon T-Shirt",
        description: "Fun cartoon print t-shirt for kids. Soft and comfortable cotton fabric.",
        price: 19.99,
        imageUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
        category: "Kids",
        sizes: ["S", "M", "L"]
      },
      {
        name: "Kids Denim Shorts",
        description: "Comfortable denim shorts for active kids. Durable and easy to wash.",
        price: 24.99,
        imageUrl: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500",
        category: "Kids",
        sizes: ["S", "M", "L"]
      },
      {
        name: "Kids Hoodie",
        description: "Warm hoodie for kids with fun designs. Perfect for outdoor activities.",
        price: 34.99,
        imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
        category: "Kids",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Kids Summer Dress",
        description: "Cute summer dress for girls. Light and colorful.",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500",
        category: "Kids",
        sizes: ["S", "M", "L"]
      },
      {
        name: "Sports Track Pants",
        description: "Comfortable track pants for sports and casual wear. Made with breathable fabric.",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500",
        category: "Men",
        sizes: ["M", "L", "XL", "XXL"]
      },
      {
        name: "Graphic Print T-Shirt",
        description: "Trendy graphic print t-shirt. Express yourself with unique designs.",
        price: 27.99,
        imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500",
        category: "Men",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Cardigan Sweater",
        description: "Comfortable cardigan sweater perfect for layering. Soft knit fabric.",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Yoga Pants",
        description: "Stretchy and comfortable yoga pants. Perfect for workouts or casual wear.",
        price: 44.99,
        imageUrl: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500",
        category: "Women",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        name: "Kids Raincoat",
        description: "Waterproof raincoat for kids. Keep them dry and stylish in rainy weather.",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
        category: "Kids",
        sizes: ["S", "M", "L"]
      },
      {
        name: "Formal Blazer",
        description: "Professional blazer perfect for business meetings. Tailored fit.",
        price: 129.99,
        imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500",
        category: "Men",
        sizes: ["M", "L", "XL"]
      },
      {
        name: "Evening Gown",
        description: "Elegant evening gown for special occasions. Luxurious fabric and design.",
        price: 179.99,
        imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500",
        category: "Women",
        sizes: ["S", "M", "L"]
      }
    ];

    const createdProducts = await Product.insertMany(products);

    res.status(201).json({
      success: true,
      count: createdProducts.length,
      products: createdProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};