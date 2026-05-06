import{j as n}from"./index-D3zHALln.js";import{u as i}from"./index-D4SotiqN.js";function a(r){const e={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...r.components},{Callout:s}=e;return s||l("Callout"),n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "Cloud Deployment Strategies"
phase: 7
phaseName: "DevOps & Deployment"
lesson: 3
slug: "cloud-deployment"
description: "Deploy backend applications to major cloud providers (AWS, GCP, Azure) using various strategies including VMs, containers, and serverless."
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:'"Compare cloud deployment options (VM, Containers, Serverless)"'}),`
`,n.jsx(e.li,{children:'"Deploy to AWS using EC2, ECS, and Lambda"'}),`
`,n.jsx(e.li,{children:'"Deploy to Google Cloud Platform"'}),`
`,n.jsx(e.li,{children:'"Deploy to Azure"'}),`
`,n.jsx(e.li,{children:'"Configure load balancers and auto-scaling"'}),`
`,n.jsx(e.li,{children:`"Implement blue-green and canary deployments"
keywords:`}),`
`,n.jsx(e.li,{children:'"cloud deployment"'}),`
`,n.jsx(e.li,{children:'"aws"'}),`
`,n.jsx(e.li,{children:'"gcp"'}),`
`,n.jsx(e.li,{children:'"azure"'}),`
`,n.jsx(e.li,{children:'"ec2"'}),`
`,n.jsx(e.li,{children:'"lambda"'}),`
`,n.jsx(e.li,{children:'"serverless"'}),`
`,n.jsx(e.li,{children:'"kubernetes"'}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h1,{children:"Cloud Deployment Strategies"}),`
`,n.jsx(e.p,{children:"Cloud deployment involves running applications on infrastructure provided by cloud service providers. Each provider offers multiple deployment options with different trade-offs."}),`
`,n.jsx(e.h2,{children:"Cloud Deployment Models"}),`
`,n.jsx(e.h3,{children:"Infrastructure as a Service (IaaS)"}),`
`,n.jsx(e.p,{children:"Rent virtual machines and manage everything (OS, middleware, runtime)."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Examples"}),": AWS EC2, Google Compute Engine, Azure VMs"]}),`
`,n.jsx(e.h3,{children:"Platform as a Service (PaaS)"}),`
`,n.jsx(e.p,{children:"Deploy code to a managed platform; provider handles infrastructure."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Examples"}),": Heroku, AWS Elastic Beanstalk, Google App Engine"]}),`
`,n.jsx(e.h3,{children:"Container as a Service (CaaS)"}),`
`,n.jsx(e.p,{children:"Deploy containerized applications to managed container platforms."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Examples"}),": AWS ECS, Google Kubernetes Engine, Azure Container Instances"]}),`
`,n.jsx(e.h3,{children:"Function as a Service (FaaS/Serverless)"}),`
`,n.jsx(e.p,{children:"Deploy individual functions that run in response to events."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Examples"}),": AWS Lambda, Google Cloud Functions, Azure Functions"]}),`
`,n.jsx(s,{type:"info",children:n.jsx(e.p,{children:"Choose deployment model based on control needs, operational overhead, and scaling requirements. Start with PaaS for simplicity, move to containers for flexibility, or serverless for event-driven workloads."})}),`
`,n.jsx(e.h2,{children:"AWS Deployment Options"}),`
`,n.jsx(e.h3,{children:"1. AWS EC2 (Elastic Compute Cloud)"}),`
`,n.jsx(e.p,{children:"Deploy to virtual machines with full control."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Install Node.js on EC2
curl -sL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# Clone and run application
git clone https://github.com/user/my-app.git
cd my-app
npm ci --production
node server.js
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Pros"}),`: Full control, familiar environment
`,n.jsx(e.strong,{children:"Cons"}),": Manual scaling, OS maintenance, limited managed services"]}),`
`,n.jsx(e.h3,{children:"2. AWS Elastic Beanstalk"}),`
`,n.jsx(e.p,{children:"PaaS solution that handles deployment, scaling, and health monitoring."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Install EB CLI
pip install awsebcli

# Initialize and deploy
eb init -p node.js-20 my-app
eb create my-app-prod
eb deploy
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:".ebextensions/01_nodecommand.config"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`option_settings:
  aws:elasticbeanstalk:container:nodejs:
    NodeCommand: "npm start"
    ProxyServer: nginx
`})}),`
`,n.jsx(e.h3,{children:"3. AWS ECS (Elastic Container Service)"}),`
`,n.jsx(e.p,{children:"Run Docker containers on managed cluster."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"ecs-task-definition.json"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-json",children:`{
  "family": "my-app",
  "networkMode": "awsvpc",
  "containerDefinitions": [
    {
      "name": "app",
      "image": "my-app:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "NODE_ENV", "value": "production" }
      ]
    }
  ],
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "256",
  "memory": "512"
}
`})}),`
`,n.jsx(e.h3,{children:"4. AWS Lambda (Serverless)"}),`
`,n.jsx(e.p,{children:"Deploy functions that run on-demand."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// handler.js
exports.handler = async (event) => {
  const response = {
    statusCode: 200,
    body: JSON.stringify({ message: 'Hello from Lambda!' }),
  };
  return response;
};
`})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Package and deploy with AWS SAM
sam init --runtime nodejs20.x --name my-api
sam build
sam deploy --guided
`})}),`
`,n.jsx(e.h2,{children:"Google Cloud Platform"}),`
`,n.jsx(e.h3,{children:"Google App Engine"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`# app.yaml
runtime: nodejs20
env: standard

instance_class: F2

automatic_scaling:
  min_instances: 1
  max_instances: 10

handlers:
  - url: /.*
    script: auto
`})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`gcloud app deploy
`})}),`
`,n.jsx(e.h3,{children:"Google Cloud Run"}),`
`,n.jsx(e.p,{children:"Deploy containerized applications with automatic scaling."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/PROJECT-ID/my-app

# Deploy to Cloud Run
gcloud run deploy my-app \\
  --image gcr.io/PROJECT-ID/my-app \\
  --platform managed \\
  --region us-central1 \\
  --allow-unauthenticated
`})}),`
`,n.jsx(e.h2,{children:"Azure Deployment"}),`
`,n.jsx(e.h3,{children:"Azure App Service"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Install Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login and create app
az login
az webapp up --sku F1 --name my-app --runtime "NODE|20-lts"
`})}),`
`,n.jsx(e.h3,{children:"Azure Container Instances"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Deploy container
az container create \\
  --resource-group my-rg \\
  --name my-app \\
  --image my-app:latest \\
  --dns-name-label my-app \\
  --ports 3000
`})}),`
`,n.jsx(e.h2,{children:"Load Balancing & Auto-Scaling"}),`
`,n.jsx(e.h3,{children:"Application Load Balancer (AWS)"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Configure target group with health check
const healthCheck = {
  path: '/health',
  interval: 30,
  timeout: 5,
  healthyThreshold: 2,
  unhealthyThreshold: 3,
};
`})}),`
`,n.jsx(e.h3,{children:"Auto-Scaling Configuration"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`# AWS Auto Scaling
MinCapacity: 2
MaxCapacity: 10
DesiredCapacity: 2

ScalingPolicy:
  TargetValue: 70.0  # Target CPU utilization
  PredefinedMetricSpecification:
    PredefinedMetricType: ASGAverageCPUUtilization
`})}),`
`,n.jsx(e.h2,{children:"Deployment Strategies"}),`
`,n.jsx(e.h3,{children:"Blue-Green Deployment"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`Production Traffic
      ↓
   [Blue] ← Current Version
   
Deploy to Green:
      ↓
   [Blue] [Green] ← New Version
   
Switch Traffic:
      ↓
   [Blue] [Green]
      ↓
   (Traffic → Green)
   
Remove Blue:
      ↓
   [Green] ← Now Production
`})}),`
`,n.jsx(e.h3,{children:"Canary Deployment"}),`
`,n.jsx(e.p,{children:"Gradually shift traffic to new version."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`# Kubernetes canary deployment
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app
spec:
  rules:
  - host: myapp.com
    http:
      paths:
      - path: /
        backend:
          service:
            name: my-app-stable
            port:
              number: 80
---
# Canary service (10% traffic)
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app-canary
  annotations:
    nginx.ingress.kubernetes.io/canary: "true"
    nginx.ingress.kubernetes.io/canary-weight: "10"
`})}),`
`,n.jsx(s,{type:"tip",children:n.jsx(e.p,{children:"Start with simple deployment strategies. Blue-green is easier to implement than canary. Use feature flags for fine-grained control over feature rollout."})}),`
`,n.jsx(e.h2,{children:"Database Considerations"}),`
`,n.jsx(e.h3,{children:"Managed Databases"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Provider"}),n.jsx(e.th,{children:"Service"}),n.jsx(e.th,{children:"Type"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"AWS"}),n.jsx(e.td,{children:"RDS"}),n.jsx(e.td,{children:"PostgreSQL, MySQL, SQL Server"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"AWS"}),n.jsx(e.td,{children:"DynamoDB"}),n.jsx(e.td,{children:"NoSQL"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"GCP"}),n.jsx(e.td,{children:"Cloud SQL"}),n.jsx(e.td,{children:"PostgreSQL, MySQL"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"GCP"}),n.jsx(e.td,{children:"Firestore"}),n.jsx(e.td,{children:"NoSQL"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Azure"}),n.jsx(e.td,{children:"Azure Database"}),n.jsx(e.td,{children:"PostgreSQL, MySQL"})]})]})]}),`
`,n.jsx(e.h3,{children:"Connection Handling"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Use connection pooling in cloud environments
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,  // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected database pool error', err);
});
`})}),`
`,n.jsx(e.h2,{children:"Environment Configuration"}),`
`,n.jsx(e.h3,{children:"Using Environment Variables"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# AWS Systems Manager Parameter Store
aws ssm put-parameter \\
  --name /my-app/prod/DATABASE_URL \\
  --value "postgresql://..." \\
  --type SecureString

# Retrieve in application
const { SSM } = require('aws-sdk');
const ssm = new SSM();

const getParam = async (name) => {
  const result = await ssm.getParameter({ 
    Name: name, 
    WithDecryption: true 
  }).promise();
  return result.Parameter.Value;
};
`})}),`
`,n.jsx(e.h2,{children:"Monitoring & Logging"}),`
`,n.jsx(e.h3,{children:"CloudWatch (AWS)"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`const AWS = require('aws-sdk');
const cloudwatch = new AWS.CloudWatch();

// Custom metric
const publishMetric = async () => {
  await cloudwatch.putMetricData({
    Namespace: 'MyApp',
    MetricData: [{
      MetricName: 'RequestCount',
      Value: 1,
      Unit: 'Count',
      Dimensions: [{ Name: 'Environment', Value: 'Production' }]
    }]
  }).promise();
};
`})}),`
`,n.jsx(e.h3,{children:"Structured Logging"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Use JSON logging in cloud
const logger = {
  info: (message, meta = {}) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      timestamp: new Date().toISOString(),
      ...meta
    }));
  },
  error: (message, error) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      timestamp: new Date().toISOString(),
      error: error?.message,
      stack: error?.stack
    }));
  }
};
`})}),`
`,n.jsx(e.h2,{children:"Exercise: Deploy to Cloud Run"}),`
`,n.jsx(e.p,{children:"Deploy a simple Express API to Google Cloud Run:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.json({ message: 'Deployed to Cloud Run!' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(PORT, () => {
  console.log(\`Listening on port \${PORT}\`);
});
`})}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"Steps:"})}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsx(e.li,{children:"Create Dockerfile"}),`
`,n.jsx(e.li,{children:"Build and push to Container Registry"}),`
`,n.jsx(e.li,{children:"Deploy to Cloud Run"}),`
`,n.jsx(e.li,{children:"Verify deployment with health check"}),`
`]}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsx(e.p,{children:"Cloud deployment offers flexibility and scalability. Key takeaways:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Choose the right deployment model for your needs"}),`
`,n.jsx(e.li,{children:"Use managed services to reduce operational overhead"}),`
`,n.jsx(e.li,{children:"Implement proper monitoring and logging"}),`
`,n.jsx(e.li,{children:"Use blue-green or canary deployments for safer releases"}),`
`,n.jsx(e.li,{children:"Handle database connections and environment configuration properly"}),`
`]}),`
`,n.jsx(e.p,{children:"This completes Phase 7! You now understand Docker, CI/CD, and cloud deployment strategies. Next, we'll dive into testing fundamentals in Phase 8."})]})}function c(r={}){const{wrapper:e}={...i(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(a,{...r})}):a(r)}function l(r,e){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default};
