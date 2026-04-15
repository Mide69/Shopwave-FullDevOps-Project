variable "project"            { type = string }
variable "env"                { type = string }
variable "vpc_id"             { type = string }
variable "vpc_cidr"           { type = string }
variable "private_subnet_ids" { type = list(string) }
variable "instance_class"     { type = string; default = "db.t3.micro" }
variable "allocated_storage"  { type = number; default = 20 }
variable "db_username"        { type = string; sensitive = true }
variable "db_password"        { type = string; sensitive = true }
