# AWS deployment target

The POC uses the same Docker images on Railway and AWS. The intended AWS mapping
is:

| Application capability | AWS service                                     |
| ---------------------- | ----------------------------------------------- |
| Web and API containers | ECS Fargate behind an Application Load Balancer |
| Worker container       | ECS Fargate service                             |
| PostgreSQL             | RDS for PostgreSQL                              |
| Queue                  | ElastiCache for Redis during the POC            |
| Scheduled runs         | EventBridge Scheduler                           |
| Files                  | S3                                              |
| Authentication         | Cognito through OIDC                            |
| Secrets                | Secrets Manager                                 |
| Logs and metrics       | CloudWatch and OpenTelemetry                    |

Add CDK stacks after the local and Railway vertical slice is operational. This
prevents the first delivery from being blocked by infrastructure design while
keeping the runtime portable.
