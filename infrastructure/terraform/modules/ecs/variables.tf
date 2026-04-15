variable "project"           { type = string }
variable "env"               { type = string }
variable "aws_region"        { type = string }
variable "execution_role_arn"{ type = string }
variable "services" {
  type = map(object({
    image  = string
    cpu    = number
    memory = number
    port   = number
    env    = map(string)
  }))
}
