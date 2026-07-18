
# Blue/Green Deployment on AWS EC2

## Overview

This project demonstrates a successful implementation of a **Blue/Green Deployment** strategy using two Amazon EC2 instances. The deployment ensures minimal downtime by switching traffic between two identical production environments.

The application was deployed on both environments, verified through browser access, and validated using health checks.

---

## Architecture

- **Blue Environment**
  - Amazon EC2 Instance
  - Application running on Port 80
  - Represents the currently active production environment.

- **Green Environment**
  - Amazon EC2 Instance
  - Identical configuration to the Blue environment.
  - Hosts the updated version of the application before traffic is switched.

---

## Technologies Used

- Amazon EC2
- Amazon Linux 
- Node.js
- Git
- SSH
- SCP

---

## Deployment Steps

### 1. Launch Two EC2 Instances

Two EC2 instances were provisioned with identical configurations.

Example:

- Blue Instance
- Green Instance

Both instances were configured to:

- Allow HTTP (Port 80)
- Allow SSH (Port 22)
- Install Node.js
- Clone the application
- Run the application

---

### 2. Deploy the Application

The application was copied to each instance using SCP.

Example:

```bash
scp -i newLive.pem index.js ec2-user@<INSTANCE_IP>:/home/ec2-user/
```

The application was then started on each server.

---

### 3. Verify Application

The application was accessed using each EC2 Public IP.

Example:

```
http://16.192.149.60

http://13.50.233.219
```

Both environments served the application successfully.

---

## Health Checks

Health checks were performed after deployment to verify that each environment was functioning correctly.

Checks performed included:

- Application responds over HTTP
- HTTP Status Code 200 OK
- Browser accessibility
- Server process running successfully

Result:

✅ Blue Environment Healthy

✅ Green Environment Healthy

---

## Deployment Validation

The following validations were completed successfully:

- Application deployed to both environments.
- Both EC2 instances accessible through SSH.
- Application reachable through browser.
- Port 80 serving application correctly.
- Health checks passed.
- No downtime experienced during deployment verification.

---

## Project Structure

```
.
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── node_modules/
```

---

## Security

Sensitive files are excluded using `.gitignore`.

Example:

```gitignore
node_modules/
.env
*.pem
```

Private SSH keys are **never committed** to GitHub.

---

## Lessons Learned

This project demonstrated:

- Blue/Green deployment principles.
- Deploying applications on multiple EC2 instances.
- Secure file transfer using SCP.
- Remote server management with SSH.
- Importance of health checks before switching production traffic.
- Protecting sensitive credentials using `.gitignore`.

---
## Images
Attached are image paths to the instances and the running deployments


## Future Improvements

- Introduce an AWS Application Load Balancer (ALB).
- Automate deployments using GitHub Actions.
- Containerize the application using Docker.
- Implement automatic rollback on failed health checks.
- Use AWS CodeDeploy for fully automated Blue/Green deployments.

---

## Author

Developed as part of an AWS Blue/Green Deployment implementation project.


