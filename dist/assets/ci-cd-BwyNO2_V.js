import{j as n}from"./index-D3zHALln.js";import{u as r}from"./index-D4SotiqN.js";function t(s){const e={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...s.components},{Callout:i}=e;return i||l("Callout"),n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "CI/CD Pipelines"
phase: 7
phaseName: "DevOps & Deployment"
lesson: 2
slug: "ci-cd"
description: "Master Continuous Integration and Continuous Deployment pipelines using GitHub Actions, GitLab CI, and modern DevOps practices."
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:'"Understand CI/CD concepts and benefits"'}),`
`,n.jsx(e.li,{children:'"Set up GitHub Actions workflows"'}),`
`,n.jsx(e.li,{children:'"Configure automated testing and linting"'}),`
`,n.jsx(e.li,{children:'"Implement automated deployment strategies"'}),`
`,n.jsx(e.li,{children:`"Handle environment-specific deployments"
keywords:`}),`
`,n.jsx(e.li,{children:'"ci/cd"'}),`
`,n.jsx(e.li,{children:'"github actions"'}),`
`,n.jsx(e.li,{children:'"gitlab ci"'}),`
`,n.jsx(e.li,{children:'"automation"'}),`
`,n.jsx(e.li,{children:'"pipeline"'}),`
`,n.jsx(e.li,{children:'"deployment"'}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h1,{children:"CI/CD Pipelines"}),`
`,n.jsx(e.p,{children:"CI/CD (Continuous Integration/Continuous Deployment) automates the process of testing, building, and deploying code changes, enabling faster and more reliable software delivery."}),`
`,n.jsx(e.h2,{children:"What is CI/CD?"}),`
`,n.jsx(e.h3,{children:"Continuous Integration (CI)"}),`
`,n.jsx(e.p,{children:"Developers frequently merge code changes into a shared repository, triggering automated builds and tests."}),`
`,n.jsx(e.h3,{children:"Continuous Delivery (CD)"}),`
`,n.jsx(e.p,{children:"Code changes are automatically prepared for release to production, but require manual approval."}),`
`,n.jsx(e.h3,{children:"Continuous Deployment (CD)"}),`
`,n.jsx(e.p,{children:"Every code change that passes automated tests is automatically deployed to production."}),`
`,n.jsx(i,{type:"info",children:n.jsx(e.p,{children:"CI/CD reduces integration problems, catches bugs early, and enables rapid iteration. Teams practicing CI/CD deploy multiple times per day versus once per week or month."})}),`
`,n.jsx(e.h2,{children:"CI/CD Pipeline Stages"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`Code Commit → Build → Test → Deploy to Staging → Deploy to Production
     ↓         ↓       ↓            ↓                    ↓
   Trigger   Compile  Unit/Int   Staging Env      Production Env
`})}),`
`,n.jsx(e.h3,{children:"Typical Pipeline Flow"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Source Control"}),": Code pushed to repository"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Build"}),": Compile code, install dependencies"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Test"}),": Run unit, integration, and E2E tests"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Static Analysis"}),": Linting, security scanning"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Package"}),": Create artifacts (Docker images, bundles)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Deploy"}),": Push to environment"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Verify"}),": Health checks, smoke tests"]}),`
`]}),`
`,n.jsx(e.h2,{children:"GitHub Actions"}),`
`,n.jsx(e.p,{children:"GitHub Actions is a popular CI/CD platform integrated directly into GitHub."}),`
`,n.jsx(e.h3,{children:"Basic Workflow Structure"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js \${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm test
      
      - name: Build application
        run: npm run build
`})}),`
`,n.jsx(e.h3,{children:"Key GitHub Actions Concepts"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Concept"}),n.jsx(e.th,{children:"Description"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"on"})}),n.jsx(e.td,{children:"Event triggers (push, PR, schedule)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"jobs"})}),n.jsx(e.td,{children:"Collection of steps to execute"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"runs-on"})}),n.jsx(e.td,{children:"Runner environment (ubuntu, windows, macos)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"steps"})}),n.jsx(e.td,{children:"Individual tasks within a job"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"uses"})}),n.jsx(e.td,{children:"Reusable action from marketplace"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"run"})}),n.jsx(e.td,{children:"Shell command to execute"})]})]})]}),`
`,n.jsx(e.h2,{children:"Advanced GitHub Actions"}),`
`,n.jsx(e.h3,{children:"Caching Dependencies"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`- name: Cache node modules
  uses: actions/cache@v3
  with:
    path: ~/.npm
    key: \${{ runner.os }}-node-\${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      \${{ runner.os }}-node-
`})}),`
`,n.jsx(e.h3,{children:"Environment Variables & Secrets"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`jobs:
  deploy:
    runs-on: ubuntu-latest
    env:
      NODE_ENV: production
    steps:
      - name: Deploy to production
        env:
          API_KEY: \${{ secrets.PRODUCTION_API_KEY }}
          DATABASE_URL: \${{ secrets.DATABASE_URL }}
        run: npm run deploy
`})}),`
`,n.jsx(e.h3,{children:"Multi-Environment Deployment"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`jobs:
  deploy-staging:
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - run: echo "Deploying to staging"
  
  deploy-production:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    needs: deploy-staging
    steps:
      - run: echo "Deploying to production"
`})}),`
`,n.jsx(e.h2,{children:"GitLab CI"}),`
`,n.jsxs(e.p,{children:["GitLab CI uses ",n.jsx(e.code,{children:".gitlab-ci.yml"})," for pipeline configuration."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`stages:
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "20"

test:
  stage: test
  image: node:\${NODE_VERSION}
  script:
    - npm ci
    - npm run lint
    - npm test

build:
  stage: build
  image: docker:latest
  services:
    - docker:dind
  script:
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA

deploy:
  stage: deploy
  script:
    - echo "Deploying to production"
  only:
    - main
`})}),`
`,n.jsx(e.h2,{children:"Testing in CI/CD"}),`
`,n.jsx(e.h3,{children:"Running Tests"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`test:
  runs-on: ubuntu-latest
  services:
    postgres:
      image: postgres:16
      env:
        POSTGRES_PASSWORD: password
      options: >-
        --health-cmd pg_isready
        --health-interval 10s
        --health-timeout 5s
        --health-retries 5
  
  steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: '20'
    - run: npm ci
    - run: npm test
      env:
        DATABASE_URL: postgresql://postgres:password@localhost:5432/test
`})}),`
`,n.jsx(e.h2,{children:"Docker Integration in CI/CD"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`name: Build and Push Docker Image

on:
  push:
    branches: [main]

jobs:
  docker:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKER_USERNAME }}
          password: \${{ secrets.DOCKER_PASSWORD }}
      
      - name: Build and push
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: |
            myorg/myapp:latest
            myorg/myapp:\${{ github.sha }}
`})}),`
`,n.jsx(e.h2,{children:"Deployment Strategies"}),`
`,n.jsx(e.h3,{children:"Blue-Green Deployment"}),`
`,n.jsx(e.p,{children:"Two identical environments (Blue = current, Green = new). Switch traffic after validation."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`deploy:
  runs-on: ubuntu-latest
  steps:
    - name: Deploy to Green
      run: ./deploy.sh green
    
    - name: Health Check Green
      run: ./health-check.sh green
    
    - name: Switch Traffic to Green
      run: ./switch-traffic.sh green
    
    - name: Drain Blue
      run: ./drain.sh blue
`})}),`
`,n.jsx(e.h3,{children:"Rolling Deployment"}),`
`,n.jsx(e.p,{children:"Gradually replace instances with new version."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`deploy:
  strategy:
    rolling:
      max_surge: 2
      max_unavailable: 0
  steps:
    - name: Update service
      run: kubectl set image deployment/app app=myapp:\${{ github.sha }}
`})}),`
`,n.jsx(e.h2,{children:"Security Scanning in CI/CD"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`security:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    
    - name: Run Trivy vulnerability scanner
      uses: aquasecurity/trivy-action@master
      with:
        image-ref: 'myapp:latest'
        format: 'table'
        exit-code: '1'
        severity: 'CRITICAL,HIGH'
    
    - name: Run Snyk security scan
      uses: snyk/actions/node@master
      env:
        SNYK_TOKEN: \${{ secrets.SNYK_TOKEN }}
`})}),`
`,n.jsx(i,{type:"warning",children:n.jsx(e.p,{children:"Never commit secrets to your repository. Use GitHub Secrets, GitLab CI/CD Variables, or dedicated secret management tools."})}),`
`,n.jsx(e.h2,{children:"Monitoring CI/CD Pipelines"}),`
`,n.jsx(e.p,{children:"Key metrics to track:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Build time"}),": How long does the pipeline take?"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Success rate"}),": Percentage of successful builds"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Deployment frequency"}),": How often do you deploy?"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Mean time to recovery"}),": How quickly can you fix issues?"]}),`
`]}),`
`,n.jsx(e.h2,{children:"Exercise: Create a CI Pipeline"}),`
`,n.jsx(e.p,{children:"Set up a GitHub Actions workflow for a Node.js API that:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["Runs on push to ",n.jsx(e.code,{children:"main"})," and ",n.jsx(e.code,{children:"develop"})," branches"]}),`
`,n.jsx(e.li,{children:"Tests against Node.js 18 and 20"}),`
`,n.jsx(e.li,{children:"Runs ESLint and Jest tests"}),`
`,n.jsx(e.li,{children:"Builds the TypeScript code"}),`
`,n.jsxs(e.li,{children:["Deploys to Heroku on ",n.jsx(e.code,{children:"main"})," branch"]}),`
`]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"Starter template:"})}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-yaml",children:`name: Node.js CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    # Your code here
`})}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsx(e.p,{children:"CI/CD automates software delivery, reducing human error and accelerating release cycles. Key takeaways:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Automate testing, building, and deployment"}),`
`,n.jsx(e.li,{children:"Use GitHub Actions or GitLab CI for pipeline definition"}),`
`,n.jsx(e.li,{children:"Implement proper secrets management"}),`
`,n.jsx(e.li,{children:"Choose appropriate deployment strategies"}),`
`,n.jsx(e.li,{children:"Monitor pipeline health and metrics"}),`
`]}),`
`,n.jsx(e.p,{children:"In the next lesson, we'll explore cloud deployment strategies for our containerized applications."})]})}function a(s={}){const{wrapper:e}={...r(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(t,{...s})}):t(s)}function l(s,e){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
