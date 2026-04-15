export const OrderSchema = {
  id: "uuid PRIMARY KEY DEFAULT gen_random_uuid()",
  user_id: "uuid REFERENCES users(id)",
  items: "JSONB NOT NULL",
  total: "NUMERIC(10,2) NOT NULL",
  status: "VARCHAR(20) DEFAULT 'pending'",
  tracking_number: "VARCHAR(100)",
  created_at: "TIMESTAMPTZ DEFAULT NOW()",
  updated_at: "TIMESTAMPTZ DEFAULT NOW()",
};
