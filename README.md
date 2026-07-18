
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
<img width="1475" height="433" alt="RegisteredTargetHealthStatus" src="https://github.com/user-attachments/assets/2af2ea21-e50c-4638-a77c-a27bbcb1b3cc" />
<img width="1822" height="328" alt="green-instance-public" src="https://github.com/user-attachments/assets/ba74e1cc-7ccd-4a40-b5e2-b1f2760210e8" />
<img width="917" height="288" alt="green-instance-healthcheck" src="https://github.com/user-attachments/assets/d750898f-cd0c-4e8e-b502-ed556a19d377" />
<img width="1816" height="820" alt="Both-Healthy-Instances" src="https://github.com/user-attachments/assets/55b4091b-3925-4213-9ce7-51d428af8439" />
<img width="1822" height="842" alt="Blue-Target-Healthy" src="https://github.com/user-attachments/assets/96c52b53-4c18-4af8-8eb7-eef1b55ca8fe" />
<img width="1116" height="582" alt="blue-health" src="https://github.com/user-attachments/assets/65c7c081-a908-4edd-9d24-ced953fa6ce2" />
<img width="1080" height="571" alt="BlueGreen" src="https://github.com/user-attachments/assets/0ce7032a-74ad-4226-81b8-7bc13f78746e" />




## Future Improvements

- Introduce an AWS Application Load Balancer (ALB).
- Automate deployments using GitHub Actions.
- Containerize the application using Docker.
- Implement automatic rollback on failed health checks.
- Use AWS CodeDeploy for fully automated Blue/Green deployments.

---

## Author

Developed as part of an AWS Blue/Green Deployment implementation project.


