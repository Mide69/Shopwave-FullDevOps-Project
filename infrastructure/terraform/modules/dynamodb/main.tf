resource "aws_dynamodb_table" "products" {
  name         = "${var.project}-products"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute { name = "id";       type = "S" }
  attribute { name = "category"; type = "S" }

  global_secondary_index {
    name            = "category-index"
    hash_key        = "category"
    projection_type = "ALL"
  }

  point_in_time_recovery { enabled = var.env == "prod" }
  tags = { Name = "${var.project}-products", Env = var.env }
}

resource "aws_dynamodb_table" "sessions" {
  name         = "${var.project}-sessions"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "sessionId"

  attribute { name = "sessionId"; type = "S" }

  ttl { attribute_name = "expiresAt"; enabled = true }
  tags = { Name = "${var.project}-sessions", Env = var.env }
}
