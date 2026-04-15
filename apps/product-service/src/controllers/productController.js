import { docClient, TABLE } from "../db/dynamo.js";
import { ScanCommand, GetCommand, PutCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "crypto";

/** List all products with optional category filter */
export async function listProducts(req, res, next) {
  try {
    const { category } = req.query;
    const params = { TableName: TABLE };
    if (category) {
      params.FilterExpression = "category = :cat";
      params.ExpressionAttributeValues = { ":cat": category };
    }
    const { Items } = await docClient.send(new ScanCommand(params));
    res.json({ data: Items });
  } catch (err) {
    next(err);
  }
}

/** Get a single product by ID */
export async function getProduct(req, res, next) {
  try {
    const { Item } = await docClient.send(new GetCommand({ TableName: TABLE, Key: { id: req.params.id } }));
    if (!Item) return res.status(404).json({ error: "Product not found" });
    res.json({ data: Item });
  } catch (err) {
    next(err);
  }
}

/** Create a new product */
export async function createProduct(req, res, next) {
  try {
    const item = { id: randomUUID(), ...req.body, createdAt: new Date().toISOString() };
    await docClient.send(new PutCommand({ TableName: TABLE, Item: item }));
    res.status(201).json({ data: item });
  } catch (err) {
    next(err);
  }
}

/** Update product fields */
export async function updateProduct(req, res, next) {
  try {
    const updates = Object.entries(req.body);
    const expr = updates.map(([k], i) => `#k${i} = :v${i}`).join(", ");
    const names = Object.fromEntries(updates.map(([k], i) => [`#k${i}`, k]));
    const values = Object.fromEntries(updates.map(([, v], i) => [`:v${i}`, v]));
    const { Attributes } = await docClient.send(new UpdateCommand({
      TableName: TABLE, Key: { id: req.params.id },
      UpdateExpression: `SET ${expr}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values,
      ReturnValues: "ALL_NEW",
    }));
    res.json({ data: Attributes });
  } catch (err) {
    next(err);
  }
}

/** Delete a product by ID */
export async function deleteProduct(req, res, next) {
  try {
    await docClient.send(new DeleteCommand({ TableName: TABLE, Key: { id: req.params.id } }));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
