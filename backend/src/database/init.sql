-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create enum types
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'cashier', 'warehouse', 'finance', 'sales', 'viewer');
CREATE TYPE subscription_tier AS ENUM ('free', 'starter', 'professional', 'enterprise');
CREATE TYPE account_type AS ENUM ('asset', 'liability', 'equity', 'revenue', 'expense');
CREATE TYPE transaction_type_enum AS ENUM ('sale', 'purchase', 'expense', 'refund');
CREATE TYPE payment_method_enum AS ENUM ('cash', 'card', 'transfer', 'credit', 'e-wallet', 'cheque');
CREATE TYPE order_status AS ENUM ('draft', 'confirmed', 'paid', 'shipped', 'delivered', 'cancelled');
CREATE TYPE invoice_status AS ENUM ('draft', 'sent', 'viewed', 'paid', 'overdue', 'cancelled');
CREATE TYPE payment_status_enum AS ENUM ('unpaid', 'partial', 'paid');

-- Create indexes for better performance
CREATE INDEX idx_users_business_id ON users(business_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_businesses_owner_id ON businesses(owner_id);
CREATE INDEX idx_businesses_active ON businesses(is_active);
CREATE INDEX idx_products_business_id ON products(business_id);
CREATE INDEX idx_inventory_product_id ON inventory(product_id);
CREATE INDEX idx_inventory_low_stock ON inventory(quantity_on_hand, reorder_point);
CREATE INDEX idx_customers_business_id ON customers(business_id);
CREATE INDEX idx_sales_orders_business_id ON sales_orders(business_id);
CREATE INDEX idx_invoices_business_id ON invoices(business_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_transactions_business_id ON transactions(business_id);
CREATE INDEX idx_transactions_date ON transactions(created_at);

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE umkm_saas_dev TO postgres;
