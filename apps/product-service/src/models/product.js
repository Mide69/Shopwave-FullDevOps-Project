/** Product schema reference for DynamoDB */
export const ProductSchema = {
  id: "String (PK)",
  name: "String",
  description: "String",
  price: "Number",
  originalPrice: "Number (optional)",
  imageUrl: "String",
  category: "String (GSI)",
  rating: "Number",
  reviewCount: "Number",
  inStock: "Boolean",
  tags: "StringSet",
  createdAt: "String (ISO8601)",
};
