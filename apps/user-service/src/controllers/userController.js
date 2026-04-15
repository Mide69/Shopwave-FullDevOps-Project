import { query } from "../db/connection.js";

/** Fetch a user profile by ID */
export async function getProfile(req, res, next) {
  try {
    const { rows } = await query("SELECT id, email, name, created_at FROM users WHERE id = $1", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/** Update a user's name or email */
export async function updateProfile(req, res, next) {
  try {
    const { name, email } = req.body;
    const { rows } = await query(
      "UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email) WHERE id = $3 RETURNING id, email, name",
      [name, email, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/** Soft-delete a user account */
export async function deleteAccount(req, res, next) {
  try {
    await query("UPDATE users SET deleted_at = NOW() WHERE id = $1", [req.params.id]);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
