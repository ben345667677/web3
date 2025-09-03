# ⚙️ מדריך מקיף ל-CI/CD

ברוכים הבאים לקורס CI/CD המקיף! קורס זה ילמד אותך את כל מה שצריך לדעת על Continuous Integration ו-Continuous Deployment.

## 📋 סקירת הקורס

CI/CD הם שיטות עבודה חיוניות בפיתוח תוכנה מודרני. קורס זה יכסה את כל הכלים, הטכניקות והשיטות המומלצות.

### 🎯 מה תלמד:
- יסודות CI/CD ועקרונות DevOps
- GitHub Actions ו-GitLab CI
- Jenkins ו-Azure DevOps
- Docker ב-CI/CD pipelines
- בדיקות אוטומטיות ופריסה
- ניטור ו-observability
- Infrastructure as Code
- אבטחה ב-CI/CD

## 🚀 דרישות מוקדמות

- ידע בסיסי ב-Git ו-GitHub
- היכרות עם Docker ו-containers
- הבנה של תהליכי פיתוח תוכנה
- ידע בסיסי בשורת פקודה

## 📚 מודולי הקורס

### 🎯 מודול 1: יסודות CI/CD
**משך זמן: 3-4 שעות**

#### מה זה CI/CD?

**Continuous Integration (CI):**
- שילוב שינויים בקוד באופן תדיר
- בדיקות אוטומטיות על כל שינוי
- גילוי מוקדם של בעיות
- שמירה על יציבות הקוד

**Continuous Delivery (CD):**
- הכנת הקוד לפריסה באופן אוטומטי
- פריסה לסביבות בדיקה
- אישור ידני לפריסה בייצור

**Continuous Deployment:**
- פריסה אוטומטית לייצור
- ללא התدخלות אנושית
- אוטומציה מלאה של התהליך

#### יתרונות CI/CD:
- **מהירות**: פריסות מהירות ותכופות
- **איכות**: פחות באגים בייצור
- **שיתוף**: עבודת צוות טובה יותר
- **אמינות**: תהליכים עקביים וחוזרים

#### CI/CD Pipeline:
```
קוד → Build → Test → Deploy → Monitor
 ↑                                ↓
 └─────── Feedback Loop ←─────────┘
```

### 🐙 מודול 2: GitHub Actions
**משך זמן: 4-5 שעות**

#### מבוא ל-GitHub Actions
GitHub Actions הוא פלטפורמת CI/CD המובנית ב-GitHub.

**מרכיבים עיקריים:**
- **Workflows**: תהליכים אוטומטיים
- **Jobs**: משימות בתוך workflow
- **Steps**: פעולות בתוך job
- **Actions**: פעולות מוכנות לשימוש

#### דוגמה בסיסית:
```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16, 18, 20]
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
    
    - name: Setup Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linting
      run: npm run lint
    
    - name: Run tests
      run: npm run test:coverage
    
    - name: Upload coverage to Codecov
      uses: codecov/codecov-action@v3
      with:
        file: ./coverage/lcov.info
```

#### CI/CD מלא עם Docker:
```yaml
name: Full CI/CD Pipeline

on:
  push:
    branches: [ main ]
    tags: [ 'v*' ]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:13
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
      env:
        DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
    
    - name: Build application
      run: npm run build

  build-and-push:
    needs: test
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    
    steps:
    - name: Checkout
      uses: actions/checkout@v4
    
    - name: Log in to Container Registry
      uses: docker/login-action@v2
      with:
        registry: ${{ env.REGISTRY }}
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    
    - name: Extract metadata
      id: meta
      uses: docker/metadata-action@v4
      with:
        images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
        tags: |
          type=ref,event=branch
          type=ref,event=pr
          type=semver,pattern={{version}}
          type=semver,pattern={{major}}.{{minor}}
    
    - name: Build and push Docker image
      uses: docker/build-push-action@v4
      with:
        context: .
        push: true
        tags: ${{ steps.meta.outputs.tags }}
        labels: ${{ steps.meta.outputs.labels }}

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Deploy to staging
      run: |
        echo "Deploying to staging environment"
        # כאן יהיו פקודות הפריסה האמיתיות
    
    - name: Run smoke tests
      run: |
        echo "Running smoke tests"
        # בדיקות בסיסיות שהפריסה עבדה
    
    - name: Deploy to production
      if: success()
      run: |
        echo "Deploying to production"
        # פריסה לייצור רק אם הכל עבר בהצלחה
```

### 🦊 מודול 3: GitLab CI
**משך זמן: 3-4 שעות**

#### GitLab CI/CD Pipeline
GitLab מגיע עם CI/CD מובנה וחזק.

```yaml
# .gitlab-ci.yml
stages:
  - build
  - test
  - security
  - deploy

variables:
  DOCKER_IMAGE: $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
  POSTGRES_DB: test_db
  POSTGRES_USER: test_user
  POSTGRES_PASSWORD: test_password

# Build stage
build:
  stage: build
  image: docker:20.10.16
  services:
    - docker:20.10.16-dind
  before_script:
    - docker login -u $CI_REGISTRY_USER -p $CI_REGISTRY_PASSWORD $CI_REGISTRY
  script:
    - docker build -t $DOCKER_IMAGE .
    - docker push $DOCKER_IMAGE
  rules:
    - if: $CI_COMMIT_BRANCH

# Test stage
unit-tests:
  stage: test
  image: node:18
  services:
    - postgres:13
  variables:
    DATABASE_URL: postgresql://$POSTGRES_USER:$POSTGRES_PASSWORD@postgres:5432/$POSTGRES_DB
  before_script:
    - npm ci
  script:
    - npm run test:unit
    - npm run test:integration
  coverage: '/Coverage: \d+\.\d+%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
    paths:
      - coverage/

e2e-tests:
  stage: test
  image: cypress/included:12.0.0
  services:
    - name: $DOCKER_IMAGE
      alias: app
  variables:
    CYPRESS_BASE_URL: http://app:3000
  script:
    - cypress run
  artifacts:
    when: always
    paths:
      - cypress/videos/
      - cypress/screenshots/
    expire_in: 1 week

# Security stage
sast:
  stage: security
  script:
    - echo "Running SAST scan"
  allow_failure: true

dependency-scanning:
  stage: security
  script:
    - npm audit
  allow_failure: true

container-scanning:
  stage: security
  image: docker:20.10.16
  services:
    - docker:20.10.16-dind
  script:
    - docker run --rm -v /var/run/docker.sock:/var/run/docker.sock 
      aquasec/trivy image $DOCKER_IMAGE
  allow_failure: true

# Deploy stages
deploy-staging:
  stage: deploy
  image: alpine/helm:latest
  script:
    - helm upgrade --install myapp-staging ./helm-chart
      --set image.tag=$CI_COMMIT_SHA
      --set environment=staging
  environment:
    name: staging
    url: https://staging.myapp.com
  rules:
    - if: $CI_COMMIT_BRANCH == "develop"

deploy-production:
  stage: deploy
  image: alpine/helm:latest
  script:
    - helm upgrade --install myapp-prod ./helm-chart
      --set image.tag=$CI_COMMIT_SHA
      --set environment=production
  environment:
    name: production
    url: https://myapp.com
  when: manual
  rules:
    - if: $CI_COMMIT_BRANCH == "main"
```

### 🏗️ מודול 4: Jenkins
**משך זמן: 4-5 שעות**

#### הקמת Jenkins
Jenkins הוא כלי CI/CD קוד פתוח גמיש וחזק.

**התקנה עם Docker:**
```bash
# הרצת Jenkins ב-Docker
docker run -d \
  --name jenkins \
  -p 8080:8080 \
  -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  jenkins/jenkins:lts
```

#### Jenkinsfile (Pipeline as Code):
```groovy
pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = "myapp:${BUILD_NUMBER}"
        REGISTRY = "docker.io"
        REGISTRY_CREDENTIAL = "dockerhub-credentials"
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build') {
            steps {
                script {
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }
        
        stage('Test') {
            parallel {
                stage('Unit Tests') {
                    steps {
                        sh 'npm run test:unit'
                    }
                    post {
                        always {
                            publishTestResults testResultsPattern: 'test-results.xml'
                            publishCoverage adapters: [
                                istanbulCoberturaAdapter('coverage/cobertura-coverage.xml')
                            ]
                        }
                    }
                }
                
                stage('Lint') {
                    steps {
                        sh 'npm run lint'
                    }
                    post {
                        always {
                            recordIssues enabledForFailure: true, tools: [esLint()]
                        }
                    }
                }
                
                stage('Security Scan') {
                    steps {
                        sh 'npm audit --audit-level moderate'
                    }
                }
            }
        }
        
        stage('Build Docker Image') {
            steps {
                script {
                    def image = docker.build("${DOCKER_IMAGE}")
                    docker.withRegistry("https://${REGISTRY}", "${REGISTRY_CREDENTIAL}") {
                        image.push()
                        image.push("latest")
                    }
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'develop'
            }
            steps {
                script {
                    sh """
                        docker run -d --name staging-${BUILD_NUMBER} \
                        -p 3001:3000 \
                        -e NODE_ENV=staging \
                        ${DOCKER_IMAGE}
                    """
                }
            }
        }
        
        stage('Integration Tests') {
            when {
                branch 'develop'
            }
            steps {
                sh 'npm run test:integration'
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            steps {
                input message: 'Deploy to production?', ok: 'Deploy'
                script {
                    sh """
                        docker run -d --name production-${BUILD_NUMBER} \
                        -p 3000:3000 \
                        -e NODE_ENV=production \
                        ${DOCKER_IMAGE}
                    """
                }
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
        success {
            slackSend channel: '#deployments', 
                     color: 'good', 
                     message: "✅ Pipeline succeeded: ${env.JOB_NAME} - ${env.BUILD_NUMBER}"
        }
        failure {
            slackSend channel: '#deployments', 
                     color: 'danger', 
                     message: "❌ Pipeline failed: ${env.JOB_NAME} - ${env.BUILD_NUMBER}"
        }
    }
}
```

### ☁️ מודול 5: Azure DevOps
**משך זמן: 3-4 שעות**

#### Azure Pipelines
```yaml
# azure-pipelines.yml
trigger:
- main
- develop

pool:
  vmImage: 'ubuntu-latest'

variables:
  buildConfiguration: 'Release'
  containerRegistry: 'myregistry.azurecr.io'
  imageRepository: 'myapp'
  dockerfilePath: '$(Build.SourcesDirectory)/Dockerfile'
  tag: '$(Build.BuildId)'

stages:
- stage: Build
  displayName: Build stage
  jobs:
  - job: Build
    displayName: Build job
    steps:
    - task: NodeTool@0
      inputs:
        versionSpec: '18.x'
      displayName: 'Install Node.js'

    - script: |
        npm ci
        npm run build
        npm run test
      displayName: 'npm install, build and test'

    - task: PublishTestResults@2
      condition: succeededOrFailed()
      inputs:
        testRunner: JUnit
        testResultsFiles: 'test-results.xml'

    - task: PublishCodeCoverageResults@1
      inputs:
        codeCoverageTool: Cobertura
        summaryFileLocation: 'coverage/cobertura-coverage.xml'

    - task: Docker@2
      displayName: Build and push image
      inputs:
        command: buildAndPush
        repository: $(imageRepository)
        dockerfile: $(dockerfilePath)
        containerRegistry: $(containerRegistry)
        tags: |
          $(tag)
          latest

- stage: Deploy
  displayName: Deploy stage
  dependsOn: Build
  condition: succeeded()
  jobs:
  - deployment: Deploy
    displayName: Deploy job
    environment: 'production'
    strategy:
      runOnce:
        deploy:
          steps:
          - task: AzureWebAppContainer@1
            displayName: 'Deploy to Azure Web App'
            inputs:
              azureSubscription: 'azure-subscription'
              appName: 'myapp-prod'
              containers: '$(containerRegistry)/$(imageRepository):$(tag)'
```

### 🐳 מודול 6: Docker ב-CI/CD
**משך זמן: 4-5 שעות**

#### Multi-stage Dockerfile לCI/CD:
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Build application
RUN npm run build

# Test stage
FROM builder AS tester

# Install dev dependencies for testing
RUN npm ci

# Run tests
RUN npm run test
RUN npm run lint

# Production stage
FROM node:18-alpine AS production

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# Copy built application from builder stage
COPY --from=builder --chown=nodejs:nodejs /app/dist ./dist
COPY --from=builder --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nodejs:nodejs /app/package.json ./

# Switch to non-root user
USER nodejs

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "dist/server.js"]
```

#### Docker Compose לבדיקות:
```yaml
# docker-compose.test.yml
version: '3.8'

services:
  app:
    build:
      context: .
      target: tester
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=test
      - DATABASE_URL=postgresql://test:test@db:5432/testdb
    depends_on:
      - db
      - redis

  db:
    image: postgres:13-alpine
    environment:
      POSTGRES_DB: testdb
      POSTGRES_USER: test
      POSTGRES_PASSWORD: test
    tmpfs:
      - /var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    tmpfs:
      - /data

  e2e:
    build:
      context: .
      dockerfile: Dockerfile.e2e
    volumes:
      - ./cypress:/cypress
    environment:
      - CYPRESS_BASE_URL=http://app:3000
    depends_on:
      - app
```

### 🛡️ מודול 7: אבטחה ב-CI/CD
**משך זמן: 3-4 שעות**

#### עקרונות אבטחה:
- **Least Privilege**: הרשאות מינימליות
- **Secret Management**: ניהול מאובטח של סודות
- **Image Scanning**: סריקת אבטחה של images
- **Supply Chain Security**: אבטחת שרשרת האספקה

#### GitHub Actions עם אבטחה:
```yaml
name: Secure CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

permissions:
  contents: read
  security-events: write
  actions: read

jobs:
  security-scan:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Run Trivy vulnerability scanner
      uses: aquasecurity/trivy-action@master
      with:
        scan-type: 'fs'
        scan-ref: '.'
        format: 'sarif'
        output: 'trivy-results.sarif'
    
    - name: Upload Trivy scan results to GitHub Security tab
      uses: github/codeql-action/upload-sarif@v2
      if: always()
      with:
        sarif_file: 'trivy-results.sarif'
    
    - name: Run Snyk to check for vulnerabilities
      uses: snyk/actions/node@master
      env:
        SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
      with:
        args: --severity-threshold=high
    
    - name: SAST with CodeQL
      uses: github/codeql-action/analyze@v2
      with:
        languages: javascript

  build:
    needs: security-scan
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Build Docker image
      run: docker build -t myapp:${{ github.sha }} .
    
    - name: Scan Docker image
      uses: aquasecurity/trivy-action@master
      with:
        image-ref: 'myapp:${{ github.sha }}'
        format: 'table'
        exit-code: '1'
        ignore-unfixed: true
        severity: 'CRITICAL,HIGH'
```

#### ניהול Secrets:
```yaml
# דוגמה לשימוש ב-secrets
steps:
- name: Deploy to AWS
  env:
    AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
    AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    DATABASE_PASSWORD: ${{ secrets.DATABASE_PASSWORD }}
  run: |
    aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
    aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
    # פריסה לAWS
```

### 📊 מודול 8: ניטור ו-Observability
**משך זמן: 3-4 שעות**

#### הקמת ניטור Pipeline:
```yaml
name: Monitoring Pipeline

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Deploy application
      run: |
        echo "Deploying application..."
        # פקודות פריסה
    
    - name: Wait for deployment
      run: sleep 30
    
    - name: Health check
      run: |
        response=$(curl -s -o /dev/null -w "%{http_code}" https://myapp.com/health)
        if [ $response != "200" ]; then
          echo "Health check failed"
          exit 1
        fi
    
    - name: Performance test
      run: |
        # בדיקת ביצועים עם Artillery או k6
        npx artillery quick --count 10 --num 2 https://myapp.com
    
    - name: Notify monitoring systems
      run: |
        # שליחת אירוע לכלי ניטור
        curl -X POST "https://api.newrelic.com/v2/applications/APP_ID/deployments.json" \
          -H "X-Api-Key: ${{ secrets.NEW_RELIC_API_KEY }}" \
          -H "Content-Type: application/json" \
          -d '{
            "deployment": {
              "revision": "${{ github.sha }}",
              "changelog": "Deployed via GitHub Actions",
              "description": "${{ github.event.head_commit.message }}",
              "user": "${{ github.actor }}"
            }
          }'
```

### 🏗️ מודול 9: Infrastructure as Code
**משך זמן: 4-5 שעות**

#### Terraform ב-CI/CD:
```yaml
name: Infrastructure CI/CD

on:
  push:
    paths:
      - 'terraform/**'
    branches: [ main ]

jobs:
  terraform:
    runs-on: ubuntu-latest
    
    defaults:
      run:
        working-directory: terraform
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Terraform
      uses: hashicorp/setup-terraform@v2
      with:
        terraform_version: 1.5.0
    
    - name: Terraform Format
      run: terraform fmt -check
    
    - name: Terraform Init
      run: terraform init
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    
    - name: Terraform Validate
      run: terraform validate
    
    - name: Terraform Plan
      run: terraform plan -out=tfplan
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    
    - name: Terraform Apply
      if: github.ref == 'refs/heads/main'
      run: terraform apply tfplan
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

## 🎯 פרויקטים מעשיים

### פרויקט 1: CI/CD לאפליקציית Node.js
- הקמת GitHub Actions pipeline מלא
- בדיקות אוטומטיות וסריקת אבטחה
- פריסה ל-AWS/Azure/GCP
- ניטור ואלרטים

### פרויקט 2: Multi-environment Pipeline
- סביבות dev, staging, production
- Blue-Green deployment
- Feature flags ו-A/B testing
- Rollback אוטומטי

### פרויקט 3: Microservices CI/CD
- Pipeline לארכיטקטורת microservices
- Container orchestration עם Kubernetes
- Service mesh ו-monitoring
- Chaos engineering

## 📈 מטריקות ו-KPIs

### מטריקות חשובות:
- **Deployment Frequency**: תדירות פריסות
- **Lead Time**: זמן מקוד לייצור
- **Mean Time to Recovery (MTTR)**: זמן שחזור ממקרי כשל
- **Change Failure Rate**: אחוז כשלים בשינויים

### דוגמה למעקב מטריקות:
```yaml
name: Metrics Collection

on:
  workflow_run:
    workflows: ["CI/CD Pipeline"]
    types: [completed]

jobs:
  collect-metrics:
    runs-on: ubuntu-latest
    
    steps:
    - name: Calculate lead time
      run: |
        # חישוב זמן מcommit לפריסה
        commit_time=$(git show -s --format=%ct ${{ github.sha }})
        deploy_time=$(date +%s)
        lead_time=$((deploy_time - commit_time))
        echo "Lead time: ${lead_time} seconds"
    
    - name: Send metrics to monitoring
      run: |
        # שליחת מטריקות לכלי ניטור
        curl -X POST "https://api.datadog.com/api/v1/series" \
          -H "Content-Type: application/json" \
          -H "DD-API-KEY: ${{ secrets.DATADOG_API_KEY }}" \
          -d '{
            "series": [{
              "metric": "deployment.lead_time",
              "points": [['$(date +%s)', '${lead_time}']],
              "tags": ["env:production", "service:myapp"]
            }]
          }'
```

## ✅ רשימת בדיקה להשלמת הקורס

- [ ] הבנת עקרונות CI/CD ו-DevOps
- [ ] יצירת GitHub Actions pipelines
- [ ] עבודה עם Jenkins ו-GitLab CI
- [ ] שילוב Docker ב-CI/CD
- [ ] הטמעת אבטחה ב-pipelines
- [ ] הקמת ניטור ו-observability
- [ ] עבודה עם Infrastructure as Code
- [ ] השלמת כל הפרויקטים המעשיים

**מזל טוב!** 🎉 השלמת את קורס CI/CD! כעת אתה יכול להקים ולנהל pipelines מתקדמים ולהטמיע DevOps בארגון.

## 🚀 הצעדים הבאים

- למד Kubernetes ו-container orchestration
- התמחה בכלי ניטור מתקדמים (Prometheus, Grafana)
- חקור GitOps ו-ArgoCD
- למד על Platform Engineering
- השג הסמכות DevOps ו-Cloud

---

**בהצלחה ב-DevOps!** ⚙️

הפוך למומחה CI/CD ותוביל מהפכה בתהליכי הפיתוח!
