import{j as n}from"./index-D3zHALln.js";import{u as i}from"./index-D4SotiqN.js";function s(t){const e={code:"code",h1:"h1",h2:"h2",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...t.components},{Callout:r}=e;return r||o("Callout"),n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "Project: E-commerce API"
phase: 9
phaseName: "Capstone Projects"
lesson: 3
slug: "ecommerce"
description: "Build a scalable E-commerce API with Node.js, Express, PostgreSQL, shopping cart, orders, payments integration, and admin dashboard endpoints."
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:'"Design complex e-commerce database schema"'}),`
`,n.jsx(e.li,{children:'"Implement product catalog with categories and inventory"'}),`
`,n.jsx(e.li,{children:'"Build shopping cart and checkout flow"'}),`
`,n.jsx(e.li,{children:'"Integrate payment gateway (Stripe mock)"'}),`
`,n.jsx(e.li,{children:'"Implement order management system"'}),`
`,n.jsx(e.li,{children:`"Add admin-only endpoints with role-based access"
keywords:`}),`
`,n.jsx(e.li,{children:'"ecommerce api"'}),`
`,n.jsx(e.li,{children:'"shopping cart"'}),`
`,n.jsx(e.li,{children:'"orders"'}),`
`,n.jsx(e.li,{children:'"payments"'}),`
`,n.jsx(e.li,{children:'"postgresql"'}),`
`,n.jsx(e.li,{children:'"role based access"'}),`
`,n.jsx(e.li,{children:'"project"'}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h1,{children:"Project: E-commerce API"}),`
`,n.jsx(e.p,{children:"Build a production-grade E-commerce API with product catalog, shopping cart, order management, and payment integration. The most complex project in the course."}),`
`,n.jsx(e.h2,{children:"Project Overview"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`E-commerce API
├── Products
│   ├── GET    /api/products       → List products (filter, paginate)
│   ├── GET    /api/products/:id   → Get product details
│   ├── POST   /api/products       → Create product (admin)
│   └── PUT    /api/products/:id   → Update product (admin)
├── Categories
│   ├── GET    /api/categories     → List categories
│   └── GET    /api/categories/:id/products → Products by category
├── Cart
│   ├── GET    /api/cart           → View cart
│   ├── POST   /api/cart/items     → Add item to cart
│   ├── PUT    /api/cart/items/:id → Update cart item
│   └── DELETE /api/cart/items/:id → Remove from cart
├── Orders
│   ├── POST   /api/orders        → Create order (checkout)
│   ├── GET    /api/orders         → List user orders
│   ├── GET    /api/orders/:id     → Get order details
│   └── PATCH  /api/orders/:id/status → Update status (admin)
└── Payments
    ├── POST   /api/payments/intent    → Create payment intent
    └── POST   /api/payments/webhook   → Payment webhook
`})}),`
`,n.jsx(e.h2,{children:"Step 1: Database Schema"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-sql",children:`-- Categories
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  parent_id INTEGER REFERENCES categories(id)
);

-- Products
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  inventory INTEGER NOT NULL DEFAULT 0 CHECK (inventory >= 0),
  category_id INTEGER REFERENCES categories(id),
  images TEXT[], -- Array of image URLs
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shopping Cart
CREATE TABLE carts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart Items
CREATE TABLE cart_items (
  id SERIAL PRIMARY KEY,
  cart_id INTEGER REFERENCES carts(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  UNIQUE(cart_id, product_id)
);

-- Orders
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  total DECIMAL(10,2) NOT NULL,
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL -- Snapshot of price at purchase
);

-- Indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
`})}),`
`,n.jsx(e.h2,{children:"Step 2: Product Service"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// src/services/productService.ts
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export async function getProducts(
  filters: ProductFilters,
  page = 1,
  limit = 20
): Promise<{ products: Product[]; total: number }> {
  const offset = (page - 1) * limit;
  let whereClause = 'WHERE 1=1';
  const params: any[] = [];
  
  if (filters.category) {
    params.push(filters.category);
    whereClause += \` AND c.slug = $\${params.length}\`;
  }
  
  if (filters.minPrice !== undefined) {
    params.push(filters.minPrice);
    whereClause += \` AND p.price >= $\${params.length}\`;
  }
  
  if (filters.maxPrice !== undefined) {
    params.push(filters.maxPrice);
    whereClause += \` AND p.price <= $\${params.length}\`;
  }
  
  if (filters.search) {
    params.push(\`%\${filters.search}%\`);
    whereClause += \` AND (p.name ILIKE $\${params.length} OR p.description ILIKE $\${params.length})\`;
  }
  
  const query = \`
    SELECT p.*, c.name as category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    \${whereClause}
    ORDER BY p.created_at DESC
    LIMIT $\${params.length + 1} OFFSET $\${params.length + 2}
  \`;
  
  const countQuery = \`
    SELECT COUNT(*) FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    \${whereClause}
  \`;
  
  const [productsResult, countResult] = await Promise.all([
    pool.query(query, [...params, limit, offset]),
    pool.query(countQuery, params)
  ]);
  
  return {
    products: productsResult.rows,
    total: parseInt(countResult.rows[0].count)
  };
}
`})}),`
`,n.jsx(e.h2,{children:"Step 3: Shopping Cart Logic"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// src/services/cartService.ts
export async function getOrCreateCart(userId: number): Promise<number> {
  let result = await pool.query('SELECT id FROM carts WHERE user_id = $1', [userId]);
  
  if (result.rows.length === 0) {
    result = await pool.query('INSERT INTO carts (user_id) VALUES ($1) RETURNING id', [userId]);
  }
  
  return result.rows[0].id;
}

export async function addToCart(cartId: number, productId: number, quantity: number): Promise<CartItem> {
  // Check inventory
  const product = await pool.query('SELECT inventory, price FROM products WHERE id = $1', [productId]);
  if (product.rows[0].inventory < quantity) {
    throw new Error('Insufficient inventory');
  }
  
  // Upsert cart item
  const result = await pool.query(
    \`INSERT INTO cart_items (cart_id, product_id, quantity)
     VALUES ($1, $2, $3)
     ON CONFLICT (cart_id, product_id)
     DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
     RETURNING *\`,
    [cartId, productId, quantity]
  );
  
  return result.rows[0];
}

export async function getCartTotal(cartId: number): Promise<number> {
  const result = await pool.query(
    \`SELECT SUM(ci.quantity * p.price) as total
     FROM cart_items ci
     JOIN products p ON ci.product_id = p.id
     WHERE ci.cart_id = $1\`,
    [cartId]
  );
  
  return parseFloat(result.rows[0].total) || 0;
}
`})}),`
`,n.jsx(e.h2,{children:"Step 4: Order Processing"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// src/services/orderService.ts
export async function createOrder(
  userId: number,
  shippingAddress: any
): Promise<{ order: Order; total: number }> {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Get cart and items
    const cartId = await getOrCreateCart(userId);
    const cartItems = await client.query(
      \`SELECT ci.*, p.price, p.inventory
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.cart_id = $1\`,
      [cartId]
    );
    
    if (cartItems.rows.length === 0) {
      throw new Error('Cart is empty');
    }
    
    // Calculate total and check inventory
    let total = 0;
    for (const item of cartItems.rows) {
      if (item.inventory < item.quantity) {
        throw new Error(\`Insufficient inventory for product \${item.product_id}\`);
      }
      total += item.price * item.quantity;
    }
    
    // Create order
    const orderResult = await client.query(
      \`INSERT INTO orders (user_id, total, shipping_address, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING *\`,
      [userId, total, shippingAddress]
    );
    const order = orderResult.rows[0];
    
    // Create order items and update inventory
    for (const item of cartItems.rows) {
      await client.query(
        \`INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)\`,
        [order.id, item.product_id, item.quantity, item.price]
      );
      
      await client.query(
        'UPDATE products SET inventory = inventory - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }
    
    // Clear cart
    await client.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId]);
    
    await client.query('COMMIT');
    return { order, total };
    
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
`})}),`
`,n.jsx(e.h2,{children:"Step 5: Role-Based Access Control"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// src/middleware/rbac.ts
export function requireRole(roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    // Get user role (in real app, store role in JWT or fetch from DB)
    // For demo, assume admin user ID is 1
    const userRole = req.userId === 1 ? 'admin' : 'user';
    
    if (!roles.includes(userRole)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
}

// Usage
router.post('/api/products', requireRole(['admin']), createProduct);
router.patch('/api/orders/:id/status', requireRole(['admin']), updateOrderStatus);
`})}),`
`,n.jsx(e.h2,{children:"Step 6: Payment Integration (Mock Stripe)"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// src/services/paymentService.ts
export async function createPaymentIntent(orderId: number, amount: number): Promise<string> {
  // Mock Stripe payment intent
  // In real app, use: const paymentIntent = await stripe.paymentIntents.create({ amount, currency: 'usd' });
  
  const mockClientSecret = \`pi_mock_\${orderId}_\${Date.now()}_secret\`;
  
  // Save payment intent to DB
  await pool.query(
    \`INSERT INTO payments (order_id, amount, status, provider_intent_id)
     VALUES ($1, $2, 'pending', $3)\`,
    [orderId, amount, mockClientSecret]
  );
  
  return mockClientSecret;
}

export async function handleWebhook(event: any): Promise<void> {
  // Handle Stripe webhook events
  if (event.type === 'payment_intent.succeeded') {
    const intent = event.data.object;
    await pool.query(
      \`UPDATE payments SET status = 'completed' WHERE provider_intent_id = $1\`,
      [intent.id]
    );
    
    // Update order status
    await pool.query(
      \`UPDATE orders SET status = 'processing' WHERE id = $1\`,
      [intent.metadata.order_id]
    );
  }
}
`})}),`
`,n.jsx(e.h2,{children:"Step 7: Testing"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`// tests/ecommerce.test.ts
describe('E-commerce Flow', () => {
  test('complete purchase flow', async () => {
    // 1. Register and login
    await request(app).post('/api/auth/register').send({
      username: 'customer',
      email: 'customer@example.com',
      password: 'password123'
    });
    
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'customer@example.com',
      password: 'password123'
    });
    const token = loginRes.body.token;
    
    // 2. Add item to cart
    await request(app)
      .post('/api/cart/items')
      .set('Authorization', \`Bearer \${token}\`)
      .send({ productId: 1, quantity: 2 })
      .expect(200);
    
    // 3. Create order
    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', \`Bearer \${token}\`)
      .send({
        shippingAddress: {
          street: '123 Main St',
          city: 'Anytown',
          country: 'USA'
        }
      })
      .expect(201);
    
    expect(orderRes.body.status).toBe('pending');
    
    // 4. Create payment
    await request(app)
      .post('/api/payments/intent')
      .set('Authorization', \`Bearer \${token}\`)
      .send({ orderId: orderRes.body.id })
      .expect(200);
  });
});
`})}),`
`,n.jsx(r,{type:"tip",children:n.jsx(e.p,{children:"This is the most complex project. Start with the database schema, test each service independently, then wire up the routes. Use transactions for order processing to ensure data consistency."})}),`
`,n.jsx(e.h2,{children:"Advanced Features"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Discount/Coupon System"}),": Apply percentage or fixed discounts"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Inventory Tracking"}),": Low stock alerts, restock notifications"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Order History & Invoices"}),": Generate PDF invoices"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Product Reviews & Ratings"}),": Users can review products"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Wishlist"}),": Save products for later"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Admin Dashboard API"}),": Sales reports, user analytics"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Multi-vendor Support"}),": Different sellers with their own products"]}),`
`]}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsx(e.p,{children:"Congratulations! You've built a full-featured E-commerce API with:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Complex relational schema"}),`
`,n.jsx(e.li,{children:"Shopping cart with inventory checks"}),`
`,n.jsx(e.li,{children:"Order processing with transactions"}),`
`,n.jsx(e.li,{children:"Payment integration patterns"}),`
`,n.jsx(e.li,{children:"Role-based access control"}),`
`,n.jsx(e.li,{children:"Comprehensive error handling"}),`
`]}),`
`,n.jsx(e.p,{children:"This capstone project demonstrates mastery of all backend development concepts. You're now equipped to build production-grade backend systems!"})]})}function d(t={}){const{wrapper:e}={...i(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}function o(t,e){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default};
