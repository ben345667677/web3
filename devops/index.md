# 🛠️ מדריך מקיף ל-DevOps ותשתיות

ברוכים הבאים לקורס DevOps המקיף! קורס זה ילמד אותך את כל מה שצריך לדעת על DevOps, Kubernetes, ניטור ואוטומציה של תשתיות.

## 📋 סקירת הקורס

DevOps הוא תרבות, שיטות עבודה וכלים המאחדים בין פיתוח (Development) לתפעול (Operations). קורס זה יכסה את כל הטכנולוגיות והשיטות החיוניות.

### 🎯 מה תלמד:
- תרבות ועקרונות DevOps
- Kubernetes ו-Container Orchestration
- Infrastructure as Code עם Terraform
- ניטור, לוגים ו-Observability
- אוטומציה ו-Configuration Management
- אבטחה ב-DevOps (DevSecOps)
- פלטפורמות ענן ושירותים
- Site Reliability Engineering (SRE)

## 🚀 דרישות מוקדמות

- ידע בסיסי ב-Linux ושורת פקודה
- היכרות עם Docker ו-containers
- הבנה של רשתות ותשתיות
- ניסיון בפיתוח תוכנה

## 📚 מודולי הקורס

### 🎯 מודול 1: יסודות DevOps
**משך זמן: 3-4 שעות**

#### מה זה DevOps?
DevOps הוא גישה המשלבת בין צוותי פיתוח לתפעול כדי לקצר מחזור הפיתוח ולספק תוכנה באיכות גבוהה.

**עקרונות DevOps:**
- **שיתוף פעולה**: שבירת הקירות בין צוותים
- **אוטומציה**: אוטומציה של תהליכים חוזרים
- **מדידה**: מעקב ומדידה של מטריקות
- **שיתוף**: שיתוף ידע וכלים

**תרבות DevOps:**
```
    Development  ←→  Operations
         ↑              ↑
    Collaboration  Automation
         ↓              ↓
    Measurement   ←→   Sharing
```

#### כלי DevOps עיקריים:
- **Version Control**: Git, GitHub, GitLab
- **CI/CD**: Jenkins, GitHub Actions, GitLab CI
- **Configuration Management**: Ansible, Puppet, Chef
- **Infrastructure as Code**: Terraform, CloudFormation
- **Containerization**: Docker, Podman
- **Orchestration**: Kubernetes, Docker Swarm
- **Monitoring**: Prometheus, Grafana, ELK Stack

### 🚢 מודול 2: Kubernetes יסודות
**משך זמן: 5-6 שעות**

#### מה זה Kubernetes?
Kubernetes (K8s) הוא פלטפורמת תזמור קונטיינרים המאפשרת לנהל אפליקציות בקונטיינרים בקנה מידה גדול.

**ארכיטקטורת Kubernetes:**
```
┌─────────────────────────────────────────────────┐
│                Master Node                      │
├─────────────┬─────────────┬─────────────────────┤
│ API Server  │ etcd        │ Controller Manager  │
├─────────────┼─────────────┼─────────────────────┤
│ Scheduler   │ kubelet     │ kube-proxy         │
└─────────────┴─────────────┴─────────────────────┘
           ↓         ↓         ↓
┌─────────────────────────────────────────────────┐
│                Worker Nodes                     │
├─────────────┬─────────────┬─────────────────────┤
│ kubelet     │ kube-proxy  │ Container Runtime   │
├─────────────┴─────────────┴─────────────────────┤
│                 Pods                            │
└─────────────────────────────────────────────────┘
```

#### רכיבי Kubernetes בסיסיים:

**Pod - יחידת הפריסה הבסיסית:**
```yaml
# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
spec:
  containers:
  - name: nginx
    image: nginx:1.21
    ports:
    - containerPort: 80
```

**Deployment - ניהול Pods:**
```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
        ports:
        - containerPort: 80
        resources:
          requests:
            memory: "64Mi"
            cpu: "250m"
          limits:
            memory: "128Mi"
            cpu: "500m"
```

**Service - חשיפת אפליקציות:**
```yaml
# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  selector:
    app: nginx
  ports:
  - protocol: TCP
    port: 80
    targetPort: 80
  type: LoadBalancer
```

#### פקודות kubectl בסיסיות:
```bash
# יצירה ועדכון משאבים
kubectl apply -f deployment.yaml
kubectl create deployment nginx --image=nginx

# צפייה במשאבים
kubectl get pods
kubectl get deployments
kubectl get services

# פרטים על משאבים
kubectl describe pod nginx-pod
kubectl logs nginx-pod

# מחיקת משאבים
kubectl delete pod nginx-pod
kubectl delete deployment nginx-deployment

# גישה לקונטיינר
kubectl exec -it nginx-pod -- bash

# העברת קבצים
kubectl cp file.txt nginx-pod:/tmp/

# Port forwarding
kubectl port-forward pod/nginx-pod 8080:80
```

### 🏗️ מודול 3: Infrastructure as Code עם Terraform
**משך זמן: 4-5 שעות**

#### מה זה Infrastructure as Code?
IaC הוא ניהול תשתיות באמצעות קוד במקום תהליכים ידניים.

**יתרונות IaC:**
- **עקביות**: תשתיות זהות בכל הסביבות
- **גרסאות**: מעקב שינויים בתשתית
- **אוטומציה**: פריסה אוטומטית של תשתיות
- **שחזור**: שחזור מהיר של תשתיות

#### Terraform - יסודות:
```hcl
# main.tf
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Variables
variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-west-2"
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "dev"
}

# VPC
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name        = "${var.environment}-vpc"
    Environment = var.environment
  }
}

# Internet Gateway
resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name        = "${var.environment}-igw"
    Environment = var.environment
  }
}

# Subnets
resource "aws_subnet" "public" {
  count = 2

  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.${count.index + 1}.0/24"
  availability_zone       = data.aws_availability_zones.available.names[count.index]
  map_public_ip_on_launch = true

  tags = {
    Name        = "${var.environment}-public-${count.index + 1}"
    Environment = var.environment
    Type        = "public"
  }
}

# Route Table
resource "aws_route_table" "public" {
  vpc_id = aws_vpc.main.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.main.id
  }

  tags = {
    Name        = "${var.environment}-public-rt"
    Environment = var.environment
  }
}

# Route Table Association
resource "aws_route_table_association" "public" {
  count = length(aws_subnet.public)

  subnet_id      = aws_subnet.public[count.index].id
  route_table_id = aws_route_table.public.id
}

# Security Group
resource "aws_security_group" "web" {
  name_prefix = "${var.environment}-web-"
  vpc_id      = aws_vpc.main.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.environment}-web-sg"
    Environment = var.environment
  }
}

# EC2 Instance
resource "aws_instance" "web" {
  ami                    = data.aws_ami.amazon_linux.id
  instance_type          = "t3.micro"
  subnet_id              = aws_subnet.public[0].id
  vpc_security_group_ids = [aws_security_group.web.id]

  user_data = <<-EOF
              #!/bin/bash
              yum update -y
              yum install -y docker
              systemctl start docker
              systemctl enable docker
              usermod -a -G docker ec2-user
              EOF

  tags = {
    Name        = "${var.environment}-web-server"
    Environment = var.environment
  }
}

# Data sources
data "aws_availability_zones" "available" {
  state = "available"
}

data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["amzn2-ami-hvm-*-x86_64-gp2"]
  }
}

# Outputs
output "vpc_id" {
  description = "VPC ID"
  value       = aws_vpc.main.id
}

output "public_subnet_ids" {
  description = "Public subnet IDs"
  value       = aws_subnet.public[*].id
}

output "web_instance_ip" {
  description = "Web server public IP"
  value       = aws_instance.web.public_ip
}
```

#### פקודות Terraform:
```bash
# אתחול Terraform
terraform init

# תכנון השינויים
terraform plan

# יישום השינויים
terraform apply

# הרס התשתית
terraform destroy

# פורמט הקוד
terraform fmt

# אימות הקוד
terraform validate

# ייבוא משאבים קיימים
terraform import aws_instance.example i-1234567890abcdef0
```

### 📊 מודול 4: ניטור ו-Observability
**משך זמן: 4-5 שעות**

#### עקרונות Observability
Observability מורכב משלושה עמודי תווך:
- **Metrics**: מדדים מספריים
- **Logs**: רשומות אירועים
- **Traces**: מעקב בקשות במערכת

#### Prometheus ו-Grafana:

**Prometheus Configuration:**
```yaml
# prometheus.yml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "rules/*.yml"

alerting:
  alertmanagers:
    - static_configs:
        - targets:
          - alertmanager:9093

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']

  - job_name: 'kubernetes-apiservers'
    kubernetes_sd_configs:
      - role: endpoints
    scheme: https
    tls_config:
      ca_file: /var/run/secrets/kubernetes.io/serviceaccount/ca.crt
    bearer_token_file: /var/run/secrets/kubernetes.io/serviceaccount/token
    relabel_configs:
      - source_labels: [__meta_kubernetes_namespace, __meta_kubernetes_service_name, __meta_kubernetes_endpoint_port_name]
        action: keep
        regex: default;kubernetes;https
```

**Docker Compose לניטור:**
```yaml
# monitoring-stack.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus:latest
    container_name: prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/etc/prometheus/console_libraries'
      - '--web.console.templates=/etc/prometheus/consoles'
      - '--storage.tsdb.retention.time=200h'
      - '--web.enable-lifecycle'

  grafana:
    image: grafana/grafana:latest
    container_name: grafana
    ports:
      - "3000:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin123
    volumes:
      - grafana_data:/var/lib/grafana
      - ./grafana/provisioning:/etc/grafana/provisioning
    depends_on:
      - prometheus

  node-exporter:
    image: prom/node-exporter:latest
    container_name: node-exporter
    ports:
      - "9100:9100"
    volumes:
      - /proc:/host/proc:ro
      - /sys:/host/sys:ro
      - /:/rootfs:ro
    command:
      - '--path.procfs=/host/proc'
      - '--path.rootfs=/rootfs'
      - '--path.sysfs=/host/sys'
      - '--collector.filesystem.mount-points-exclude=^/(sys|proc|dev|host|etc)($$|/)'

  alertmanager:
    image: prom/alertmanager:latest
    container_name: alertmanager
    ports:
      - "9093:9093"
    volumes:
      - ./alertmanager.yml:/etc/alertmanager/alertmanager.yml

volumes:
  prometheus_data:
  grafana_data:
```

#### ELK Stack (Elasticsearch, Logstash, Kibana):
```yaml
# elk-stack.yml
version: '3.8'

services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.8.0
    container_name: elasticsearch
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"
    volumes:
      - elasticsearch_data:/usr/share/elasticsearch/data

  logstash:
    image: docker.elastic.co/logstash/logstash:8.8.0
    container_name: logstash
    volumes:
      - ./logstash/config/logstash.yml:/usr/share/logstash/config/logstash.yml:ro
      - ./logstash/pipeline:/usr/share/logstash/pipeline:ro
    ports:
      - "5044:5044"
      - "5000:5000/tcp"
      - "5000:5000/udp"
      - "9600:9600"
    environment:
      LS_JAVA_OPTS: "-Xmx256m -Xms256m"
    depends_on:
      - elasticsearch

  kibana:
    image: docker.elastic.co/kibana/kibana:8.8.0
    container_name: kibana
    ports:
      - "5601:5601"
    environment:
      ELASTICSEARCH_URL: http://elasticsearch:9200
      ELASTICSEARCH_HOSTS: '["http://elasticsearch:9200"]'
    depends_on:
      - elasticsearch

volumes:
  elasticsearch_data:
```

### 🤖 מודול 5: Configuration Management עם Ansible
**משך זמן: 3-4 שעות**

#### מה זה Configuration Management?
ניהול הגדרות של שרתים ואפליקציות באופן אוטומטי ועקבי.

#### Ansible Playbook:
```yaml
# site.yml
---
- name: Configure web servers
  hosts: webservers
  become: yes
  vars:
    nginx_port: 80
    app_user: www-data

  tasks:
    - name: Update apt cache
      apt:
        update_cache: yes
        cache_valid_time: 3600

    - name: Install required packages
      apt:
        name:
          - nginx
          - nodejs
          - npm
          - git
        state: present

    - name: Create application user
      user:
        name: "{{ app_user }}"
        system: yes
        shell: /bin/bash
        home: /var/www

    - name: Clone application repository
      git:
        repo: https://github.com/myorg/myapp.git
        dest: /var/www/myapp
        version: main
      become_user: "{{ app_user }}"

    - name: Install npm dependencies
      npm:
        path: /var/www/myapp
      become_user: "{{ app_user }}"

    - name: Configure nginx
      template:
        src: nginx.conf.j2
        dest: /etc/nginx/sites-available/myapp
      notify: restart nginx

    - name: Enable nginx site
      file:
        src: /etc/nginx/sites-available/myapp
        dest: /etc/nginx/sites-enabled/myapp
        state: link
      notify: restart nginx

    - name: Start and enable services
      systemd:
        name: "{{ item }}"
        state: started
        enabled: yes
      loop:
        - nginx
        - nodejs

  handlers:
    - name: restart nginx
      systemd:
        name: nginx
        state: restarted
```

**Inventory File:**
```ini
# inventory/hosts
[webservers]
web1.example.com ansible_host=192.168.1.10
web2.example.com ansible_host=192.168.1.11

[databases]
db1.example.com ansible_host=192.168.1.20

[all:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/id_rsa
```

### 🛡️ מודול 6: DevSecOps - אבטחה ב-DevOps
**משך זמן: 3-4 שעות**

#### עקרונות DevSecOps
שילוב אבטחה בכל שלב של מחזור הפיתוח.

**Security Pipeline:**
```yaml
name: Security Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  security-scan:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    # SAST - Static Application Security Testing
    - name: Run CodeQL Analysis
      uses: github/codeql-action/analyze@v2
      with:
        languages: javascript
    
    # Dependency Scanning
    - name: Run Snyk to check for vulnerabilities
      uses: snyk/actions/node@master
      env:
        SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
      with:
        args: --severity-threshold=high
    
    # Secret Scanning
    - name: Run TruffleHog
      uses: trufflesecurity/trufflehog@main
      with:
        path: ./
        base: main
        head: HEAD
    
    # Infrastructure Security
    - name: Run Checkov
      uses: bridgecrewio/checkov-action@master
      with:
        directory: ./terraform
        framework: terraform
    
    # Container Security
    - name: Build Docker image
      run: docker build -t myapp:${{ github.sha }} .
    
    - name: Run Trivy vulnerability scanner
      uses: aquasecurity/trivy-action@master
      with:
        image-ref: 'myapp:${{ github.sha }}'
        format: 'sarif'
        output: 'trivy-results.sarif'
    
    - name: Upload Trivy scan results
      uses: github/codeql-action/upload-sarif@v2
      if: always()
      with:
        sarif_file: 'trivy-results.sarif'
```

### 🏢 מודול 7: Site Reliability Engineering (SRE)
**משך זמן: 3-4 שעות**

#### עקרונות SRE
- **Service Level Objectives (SLO)**: יעדי רמת שירות
- **Service Level Indicators (SLI)**: מדדי רמת שירות
- **Error Budgets**: תקציב שגיאות
- **Toil Reduction**: הפחתת עבודה חוזרת

#### דוגמה ל-SLO:
```yaml
# slo.yaml
apiVersion: sloth.slok.dev/v1
kind: PrometheusServiceLevel
metadata:
  name: myapp-slo
spec:
  service: "myapp"
  labels:
    team: "platform"
  slos:
    - name: "requests-availability"
      objective: 99.9
      description: "99.9% of requests should be successful"
      sli:
        events:
          error_query: |
            sum(rate(http_requests_total{service="myapp",code=~"5.."}[5m]))
          total_query: |
            sum(rate(http_requests_total{service="myapp"}[5m]))
      alerting:
        name: MyappHighErrorRate
        labels:
          category: "availability"
        annotations:
          summary: "High error rate on myapp"
        page_alert:
          labels:
            severity: "critical"
        ticket_alert:
          labels:
            severity: "warning"
```

## 🎯 פרויקטים מעשיים

### פרويקט 1: מערכת ניטור מלאה
- הקמת Prometheus ו-Grafana
- יצירת dashboards מותאמים אישית
- הגדרת alerts ו-notifications
- ניטור אפליקציות ותשתיות

### פרויקט 2: Kubernetes Cluster
- הקמת Kubernetes cluster
- פריסת אפליקציות מורכבות
- הגדרת networking ו-storage
- CI/CD ל-Kubernetes

### פרויקט 3: Infrastructure as Code
- ניהול תשתית מלאה עם Terraform
- Multi-environment setup
- State management ו-remote backends
- Modules ו-best practices

### פרויקט 4: DevSecOps Pipeline
- הטמעת אבטחה ב-CI/CD
- Automated security testing
- Container security scanning
- Compliance monitoring

## 📈 מטריקות DevOps

### The Four Key Metrics:
1. **Deployment Frequency**: תדירות פריסות
2. **Lead Time for Changes**: זמן מקוד לייצור
3. **Mean Time to Recovery**: זמן שחזור ממקרי כשל
4. **Change Failure Rate**: אחוז כשלים בשינויים

### דוגמה למעקב מטריקות:
```python
# metrics_collector.py
import time
import requests
from prometheus_client import start_http_server, Counter, Histogram, Gauge

# Define metrics
DEPLOYMENT_COUNTER = Counter('deployments_total', 'Total deployments', ['environment', 'service'])
LEAD_TIME_HISTOGRAM = Histogram('lead_time_seconds', 'Lead time from commit to deploy')
MTTR_GAUGE = Gauge('mttr_seconds', 'Mean time to recovery')
CHANGE_FAILURE_RATE = Gauge('change_failure_rate', 'Change failure rate percentage')

class MetricsCollector:
    def __init__(self):
        self.start_time = time.time()
    
    def record_deployment(self, environment, service):
        DEPLOYMENT_COUNTER.labels(environment=environment, service=service).inc()
    
    def record_lead_time(self, commit_time, deploy_time):
        lead_time = deploy_time - commit_time
        LEAD_TIME_HISTOGRAM.observe(lead_time)
    
    def update_mttr(self, mttr_seconds):
        MTTR_GAUGE.set(mttr_seconds)
    
    def update_change_failure_rate(self, failure_rate):
        CHANGE_FAILURE_RATE.set(failure_rate)

if __name__ == '__main__':
    collector = MetricsCollector()
    start_http_server(8000)
    
    while True:
        # Simulate metrics collection
        collector.record_deployment('production', 'web-app')
        time.sleep(60)
```

## ✅ רשימת בדיקה להשלמת הקורס

- [ ] הבנת עקרונות ותרבות DevOps
- [ ] שליטה ב-Kubernetes ו-container orchestration
- [ ] יצירת Infrastructure as Code עם Terraform
- [ ] הקמת מערכות ניטור מתקדמות
- [ ] אוטומציה עם Ansible
- [ ] הטמעת DevSecOps practices
- [ ] הבנת עקרונות SRE
- [ ] השלמת כל הפרויקטים המעשיים

**מזל טוב!** 🎉 השלמת את קורס DevOps! כעת אתה יכול להוביל מהפכת DevOps בארגון ולנהל תשתיות מורכבות.

## 🚀 הצעדים הבאים

- התמחה בפלטפורמות ענן ספציפיות (AWS, Azure, GCP)
- למד על Service Mesh (Istio, Linkerd)
- חקור GitOps ו-ArgoCD
- התמחה ב-Observability מתקדם
- השג הסמכות DevOps ו-Cloud
- הוביל צוותים ותרבות DevOps

---

**בהצלחה ב-DevOps!** 🛠️

הפוך למומחה DevOps ותוביל ארגונים לעידן החדש של פיתוח ותפעול!
