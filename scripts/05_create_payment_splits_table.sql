-- Create payment_splits table to track detailed payment split information
CREATE TABLE IF NOT EXISTS payment_splits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  partner_id UUID NOT NULL REFERENCES partners(id),
  total_amount DECIMAL(10,2) NOT NULL,
  main_business_amount DECIMAL(10,2) NOT NULL,
  partner_amount DECIMAL(10,2) NOT NULL,
  stripe_fee DECIMAL(10,2) DEFAULT 0.00,
  net_amount DECIMAL(10,2) NOT NULL, -- Amount after Stripe fees
  split_percentage DECIMAL(5,4) NOT NULL, -- Partner's percentage of the sale
  processed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_payment_splits_order ON payment_splits(order_id);
CREATE INDEX IF NOT EXISTS idx_payment_splits_partner ON payment_splits(partner_id);
