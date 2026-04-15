resource "aws_api_gateway_rest_api" "main" {
  name        = "${var.project}-${var.env}"
  description = "ShopWave API Gateway"
  endpoint_configuration { types = ["REGIONAL"] }
}

resource "aws_api_gateway_deployment" "main" {
  rest_api_id = aws_api_gateway_rest_api.main.id
  depends_on  = [aws_api_gateway_rest_api.main]
  lifecycle   { create_before_destroy = true }
}

resource "aws_api_gateway_stage" "main" {
  deployment_id = aws_api_gateway_deployment.main.id
  rest_api_id   = aws_api_gateway_rest_api.main.id
  stage_name    = var.env

  access_log_settings {
    destination_arn = aws_cloudwatch_log_group.apigw.arn
  }
}

resource "aws_cloudwatch_log_group" "apigw" {
  name              = "/aws/apigateway/${var.project}-${var.env}"
  retention_in_days = 14
}
