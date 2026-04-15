/** User schema definition (reference — actual DDL lives in migrations) */
export const UserSchema = {
  id: "uuid PRIMARY KEY DEFAULT gen_random_uuid()",
  email: "VARCHAR(255) UNIQUE NOT NULL",
  name: "VARCHAR(255) NOT NULL",
  password_hash: "TEXT NOT NULL",
  created_at: "TIMESTAMPTZ DEFAULT NOW()",
  deleted_at: "TIMESTAMPTZ",
};
