import{j as e}from"./index-D3zHALln.js";import{u as c}from"./index-D4SotiqN.js";function r(s){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...s.components},{Callout:i}=n;return i||o("Callout"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Docker & Containerization"
phase: 7
phaseName: "DevOps & Deployment"
lesson: 1
slug: "docker"
description: "Learn Docker fundamentals, containerization concepts, Dockerfile creation, and container orchestration for backend applications."
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'"Understand containerization vs virtualization"'}),`
`,e.jsx(n.li,{children:'"Learn Docker architecture and core concepts"'}),`
`,e.jsx(n.li,{children:'"Create Dockerfiles for Node.js applications"'}),`
`,e.jsx(n.li,{children:'"Manage multi-container apps with Docker Compose"'}),`
`,e.jsx(n.li,{children:`"Apply best practices for production containers"
keywords:`}),`
`,e.jsx(n.li,{children:'"docker"'}),`
`,e.jsx(n.li,{children:'"containerization"'}),`
`,e.jsx(n.li,{children:'"dockerfile"'}),`
`,e.jsx(n.li,{children:'"docker compose"'}),`
`,e.jsx(n.li,{children:'"containers"'}),`
`,e.jsx(n.li,{children:'"images"'}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h1,{children:"Docker & Containerization"}),`
`,e.jsx(n.p,{children:'Docker revolutionized how we build, ship, and run applications. It solves the "it works on my machine" problem by packaging applications with their dependencies into standardized units called containers.'}),`
`,e.jsx(n.h2,{children:"What is Docker?"}),`
`,e.jsx(n.p,{children:"Docker is a platform that enables developers to package applications into containers—standardized executable components combining application source code with the operating system (OS) libraries and dependencies required to run that code in any environment."}),`
`,e.jsx(i,{type:"info",children:e.jsx(n.p,{children:"Docker containers are lightweight, standalone, and executable packages that include everything needed to run an application: code, runtime, system tools, system libraries, and settings."})}),`
`,e.jsx(n.h2,{children:"Virtual Machines vs Containers"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Feature"}),e.jsx(n.th,{children:"Virtual Machines"}),e.jsx(n.th,{children:"Docker Containers"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Isolation"}),e.jsx(n.td,{children:"Full OS virtualization"}),e.jsx(n.td,{children:"Process-level isolation"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Startup Time"}),e.jsx(n.td,{children:"Minutes"}),e.jsx(n.td,{children:"Seconds"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Size"}),e.jsx(n.td,{children:"GBs"}),e.jsx(n.td,{children:"MBs"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Resource Usage"}),e.jsx(n.td,{children:"Heavy (each has its own OS)"}),e.jsx(n.td,{children:"Lightweight (share host OS kernel)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Performance"}),e.jsx(n.td,{children:"Slower (hardware virtualization)"}),e.jsx(n.td,{children:"Near-native speed"})]})]})]}),`
`,e.jsx(n.h2,{children:"Docker Architecture"}),`
`,e.jsx(n.p,{children:"Docker uses a client-server architecture:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`Docker Client → Docker Daemon → Containers
                    ↓
              Docker Images
                    ↓
              Docker Registry (Docker Hub)
`})}),`
`,e.jsx(n.h3,{children:"Core Components"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Docker Daemon (",e.jsx(n.code,{children:"dockerd"}),")"]}),": Background service that manages Docker objects"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Docker Client"}),": CLI tool for interacting with Docker"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Docker Images"}),": Read-only templates for creating containers"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Docker Containers"}),": Runnable instances of images"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Docker Registry"}),": Stores and distributes Docker images"]}),`
`]}),`
`,e.jsx(n.h2,{children:"Installing Docker"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Ubuntu/Debian
sudo apt update
sudo apt install docker.io -y
sudo systemctl start docker
sudo systemctl enable docker

# Verify installation
docker --version
docker run hello-world
`})}),`
`,e.jsx(n.h2,{children:"Essential Docker Commands"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Pull an image from Docker Hub
docker pull node:20-alpine

# List downloaded images
docker images

# Run a container
docker run -d -p 3000:3000 --name my-app node:20-alpine

# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# Stop a container
docker stop my-app

# Remove a container
docker rm my-app

# Remove an image
docker rmi node:20-alpine

# Execute command in running container
docker exec -it my-app sh

# View container logs
docker logs my-app
`})}),`
`,e.jsx(n.h2,{children:"Dockerfile Basics"}),`
`,e.jsx(n.p,{children:"A Dockerfile is a text document containing instructions to build a Docker image."}),`
`,e.jsx(n.h3,{children:"Basic Dockerfile for Node.js App"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-dockerfile",children:`# Use official Node.js runtime as base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Build the application (if needed)
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Command to run the application
CMD ["node", "dist/server.js"]
`})}),`
`,e.jsx(n.h3,{children:"Dockerfile Instructions Explained"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Instruction"}),e.jsx(n.th,{children:"Purpose"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"FROM"})}),e.jsx(n.td,{children:"Base image to build upon"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"WORKDIR"})}),e.jsx(n.td,{children:"Set working directory for subsequent instructions"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"COPY"})}),e.jsx(n.td,{children:"Copy files from host to container"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"RUN"})}),e.jsx(n.td,{children:"Execute commands during build"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"EXPOSE"})}),e.jsx(n.td,{children:"Document which port the container listens on"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"CMD"})}),e.jsx(n.td,{children:"Default command to run when container starts"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"ENV"})}),e.jsx(n.td,{children:"Set environment variables"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"ARG"})}),e.jsx(n.td,{children:"Define build-time variables"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"VOLUME"})}),e.jsx(n.td,{children:"Create mount point for volumes"})]})]})]}),`
`,e.jsx(i,{type:"tip",children:e.jsxs(n.p,{children:["Always copy ",e.jsx(n.code,{children:"package.json"})," and run ",e.jsx(n.code,{children:"npm install"})," BEFORE copying the rest of your code. This leverages Docker's layer caching—if your dependencies haven't changed, Docker reuses the cached layer."]})}),`
`,e.jsx(n.h2,{children:"Multi-Stage Builds"}),`
`,e.jsxs(n.p,{children:["Multi-stage builds allow you to use multiple ",e.jsx(n.code,{children:"FROM"})," statements in your Dockerfile, reducing final image size."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-dockerfile",children:`# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]
`})}),`
`,e.jsx(n.p,{children:"This creates a minimal production image without build tools and dev dependencies."}),`
`,e.jsx(n.h2,{children:"Docker Compose"}),`
`,e.jsx(n.p,{children:"Docker Compose defines and runs multi-container Docker applications using a YAML file."}),`
`,e.jsxs(n.h3,{children:[e.jsx(n.code,{children:"docker-compose.yml"})," Example"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-yaml",children:`version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: myapp
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
`})}),`
`,e.jsx(n.h3,{children:"Docker Compose Commands"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Stop all services
docker compose down

# Rebuild and start
docker compose up -d --build

# Scale a service
docker compose up -d --scale app=3
`})}),`
`,e.jsx(n.h2,{children:"Best Practices"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Use ",e.jsx(n.code,{children:".dockerignore"})]}),": Exclude unnecessary files from build context"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`node_modules
npm-debug.log
.git
.env
*.md
`})}),`
`,e.jsxs(n.ol,{start:"2",children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Use specific image tags"}),": Avoid ",e.jsx(n.code,{children:"latest"})," tag in production"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-dockerfile",children:`FROM node:20.11.0-alpine3.19
`})}),`
`,e.jsxs(n.ol,{start:"3",children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run as non-root user"}),":"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-dockerfile",children:`RUN addgroup -g 1001 -S nodejs && \\
    adduser -S nodejs -u 1001
USER nodejs
`})}),`
`,e.jsxs(n.ol,{start:"4",children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Minimize layers"}),": Combine related RUN commands"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-dockerfile",children:`RUN apk add --no-cache curl git && \\
    npm ci --only=production && \\
    npm cache clean --force
`})}),`
`,e.jsxs(n.ol,{start:"5",children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Scan for vulnerabilities"}),":"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`docker scan my-image:tag
`})}),`
`,e.jsx(i,{type:"warning",children:e.jsx(n.p,{children:"Never store secrets in Docker images. Use environment variables, Docker secrets, or external secret management systems."})}),`
`,e.jsx(n.h2,{children:"Exercise: Containerize a Node.js API"}),`
`,e.jsx(n.p,{children:"Create a Dockerfile for a simple Express API:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Docker!' });
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Your Task:"})}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Create a Dockerfile for this application"}),`
`,e.jsxs(n.li,{children:["Build the image: ",e.jsx(n.code,{children:"docker build -t my-api ."})]}),`
`,e.jsxs(n.li,{children:["Run the container: ",e.jsx(n.code,{children:"docker run -p 3000:3000 my-api"})]}),`
`,e.jsxs(n.li,{children:["Test: ",e.jsx(n.code,{children:"curl localhost:3000"})]}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"Docker provides a consistent environment for developing, testing, and deploying applications. Key takeaways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Containers are lightweight, portable, and isolated"}),`
`,e.jsx(n.li,{children:"Dockerfiles define how to build images"}),`
`,e.jsx(n.li,{children:"Multi-stage builds optimize image size"}),`
`,e.jsx(n.li,{children:"Docker Compose manages multi-container applications"}),`
`,e.jsx(n.li,{children:"Follow best practices for security and efficiency"}),`
`]}),`
`,e.jsx(n.p,{children:"In the next lesson, we'll explore CI/CD pipelines to automate testing and deployment of our containerized applications."})]})}function t(s={}){const{wrapper:n}={...c(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}function o(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{t as default};
