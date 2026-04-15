resource "aws_db_subnet_group" "main" {
  name       = "${var.project}-${var.env}-rds"
  subnet_ids = var.private_subnet_ids
}

resource "aws_security_group" "rds" {
  name   = "${var.project}-${var.env}-rds-sg"
  vpc_id = var.vpc_id
  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }
}

resource "aws_db_instance" "main" {
  identifier             = "${var.project}-${var.env}"
  engine                 = "postgres"
  engine_version         = "16.3"
  instance_class         = var.instance_class
  allocated_storage      = var.allocated_storage
  storage_encrypted      = true
  db_name                = "shopwave"
  username               = var.db_username
  password               = var.db_password
  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.rds.id]
  skip_final_snapshot    = var.env != "prod"
  deletion_protection    = var.env == "prod"
  backup_retention_period = var.env == "prod" ? 7 : 1
  multi_az               = var.env == "prod"
  tags = { Name = "${var.project}-${var.env}-rds" }
}
