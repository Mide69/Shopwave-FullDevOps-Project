resource "aws_ecs_cluster" "main" {
  name = "${var.project}-${var.env}"
  setting { name = "containerInsights"; value = "enabled" }
}

resource "aws_ecs_task_definition" "service" {
  for_each                 = var.services
  family                   = "${var.project}-${var.env}-${each.key}"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = each.value.cpu
  memory                   = each.value.memory
  execution_role_arn       = var.execution_role_arn

  container_definitions = jsonencode([{
    name      = each.key
    image     = each.value.image
    portMappings = [{ containerPort = each.value.port }]
    environment  = [for k, v in each.value.env : { name = k, value = v }]
    logConfiguration = {
      logDriver = "awslogs"
      options = {
        "awslogs-group"         = "/ecs/${var.project}/${var.env}/${each.key}"
        "awslogs-region"        = var.aws_region
        "awslogs-stream-prefix" = "ecs"
      }
    }
  }])
}
