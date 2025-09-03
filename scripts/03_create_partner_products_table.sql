-- Create partner_products table for products with partner-added margins
CREATE TABLE IF NOT EXISTS partner_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id UUID NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  partner_margin DECIMAL(10,2) NOT NULL, -- Amount partner adds to base price
  final_price DECIMAL(10,2) NOT NULL, -- base_price + partner_margin
  stripe_price_id VARCHAR(255), -- Stripe Price ID for partner's version
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Ensure unique partner-product combinations
  UNIQUE(partner_id, product_id)
);

-- Create indexes for efficient queries
CREATE INDEX IF NOT EXISTS idx_partner_products_partner ON partner_products(partner_id);
CREATE INDEX IF NOT EXISTS idx_partner_products_product ON partner_products(product_id);
CREATE INDEX IF NOT EXISTS idx_partner_products_active ON partner_products(is_active);
