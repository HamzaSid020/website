import type { DiagramSpec } from '../components/diagrams/types';

/**
 * E-Commerce Analytics Platform: drawn from the Terraform in
 * github.com/HamzaSid020/aws-ecommerce-analytics (api-gateway.tf, lambda.tf, dynamodb.tf,
 * notifications.tf, s3-data.tf). Edges reflect routes, env-var wiring and the alarm definition.
 */
export const ecommerceDiagram: DiagramSpec = {
  id: 'ecommerce',
  title: 'E-Commerce Analytics Platform architecture',
  description:
    'Clients call API Gateway over HTTPS. A Cognito authorizer protects the order routes. Five Lambda functions read and write four DynamoDB tables, order events publish to SNS, and a CloudWatch alarm sends alerts through a second SNS topic.',
  width: 1080,
  height: 600,
  groups: [{ label: 'AWS Region (us-east-1), provisioned by Terraform', x: 186, y: 14, w: 880, h: 572 }],
  nodes: [
    { id: 'client', label: 'Client', sub: 'HTTPS caller', icon: 'monitor', x: 16, y: 250, w: 140, external: true, note: 'Calls the REST API over HTTPS. The test script signs in through Cognito first to get a JWT.' },
    { id: 'cognito', label: 'Amazon Cognito', sub: 'user pool + JWT', icon: 'key-round', x: 210, y: 70, note: 'User pool and identity pool. Issues the JWTs that the API Gateway authorizer validates.' },
    { id: 'apigw', label: 'API Gateway', sub: 'REST API', icon: 'network', x: 210, y: 250, note: 'Three routes: GET /products (public), GET /orders and POST /orders (Cognito authorizer).' },
    { id: 'lake', label: 'S3 data lake', sub: 'IA 30d, Glacier 60d', icon: 'archive', x: 210, y: 410, note: 'Encrypted, versioned bucket with a lifecycle policy: Standard-IA at 30 days, Glacier at 60, expiry at 365.' },
    { id: 'content', label: 'S3 user content', sub: 'CORS enabled', icon: 'hard-drive', x: 210, y: 500, note: 'Bucket for user uploads, with CORS configured and public bucket policies blocked.' },

    { id: 'fn-products', label: 'get-products', sub: 'GET /products', icon: 'square-function', x: 430, y: 40, note: 'Lambda (Python 3.9). Reads the products table.' },
    { id: 'fn-order', label: 'order-processor', sub: 'POST /orders', icon: 'square-function', x: 430, y: 150, note: 'Lambda (Python 3.9). Wired to the orders, products and inventory tables and the order-notifications topic.' },
    { id: 'fn-orders', label: 'get-orders', sub: 'GET /orders', icon: 'square-function', x: 430, y: 250, note: 'Lambda (Python 3.9). Reads the orders table.' },
    { id: 'fn-worker', label: 'order-worker', sub: 'background', icon: 'square-function', x: 430, y: 380, note: 'Lambda (Python 3.9). Wired to the orders and analytics tables.' },
    { id: 'fn-analytics', label: 'analytics-processor', sub: 'background', icon: 'square-function', x: 430, y: 500, note: 'Lambda (Python 3.9). Wired to the analytics table.' },

    { id: 't-products', label: 'products', sub: 'DynamoDB', icon: 'database', x: 660, y: 40, note: 'On-demand DynamoDB table.' },
    { id: 't-inventory', label: 'inventory', sub: 'DynamoDB', icon: 'database', x: 660, y: 150, note: 'On-demand DynamoDB table.' },
    { id: 't-orders', label: 'orders', sub: 'DynamoDB, PITR', icon: 'database', x: 660, y: 250, note: 'On-demand DynamoDB table with point-in-time recovery.' },
    { id: 't-analytics', label: 'analytics', sub: 'DynamoDB', icon: 'database', x: 660, y: 440, note: 'On-demand DynamoDB table.' },

    { id: 'sns-orders', label: 'SNS', sub: 'order-notifications', icon: 'send', x: 880, y: 40, note: 'Topic that order-processor is allowed to publish to.' },
    { id: 'logs', label: 'CloudWatch Logs', sub: 'all functions', icon: 'scroll-text', x: 880, y: 250, note: 'Every function writes execution logs; the test script checks them after a run.' },
    { id: 'alarm', label: 'CloudWatch alarm', sub: 'Lambda errors', icon: 'siren', x: 880, y: 380, note: 'Watches order-processor errors: more than five in two consecutive five-minute periods.' },
    { id: 'sns-alerts', label: 'SNS alerts', sub: 'email subscription', icon: 'mail', x: 880, y: 500, note: 'Alarm action. Delivers the alert by email.' },
  ],
  edges: [
    { from: 'client', to: 'apigw' },
    { from: 'cognito', to: 'apigw', label: 'JWT authorizer', fromSide: 'bottom', toSide: 'top' },
    { from: 'apigw', to: 'fn-products', bend: 405 },
    { from: 'apigw', to: 'fn-order', bend: 405 },
    { from: 'apigw', to: 'fn-orders' },
    { from: 'fn-products', to: 't-products' },
    { from: 'fn-order', to: 't-products', bend: 615 },
    { from: 'fn-order', to: 't-inventory' },
    { from: 'fn-order', to: 't-orders', bend: 615 },
    { from: 'fn-order', to: 'sns-orders', fromSide: 'top', toSide: 'bottom', via: [[515, 124], [965, 124]] },
    { from: 'fn-orders', to: 't-orders' },
    { from: 'fn-worker', to: 't-orders', bend: 638 },
    { from: 'fn-worker', to: 't-analytics', bend: 638 },
    { from: 'fn-analytics', to: 't-analytics', bend: 625 },
    { from: 'alarm', to: 'sns-alerts', fromSide: 'bottom', toSide: 'top' },
  ],
  steps: [
    'A client calls API Gateway over HTTPS.',
    'GET /products is public and invokes get-products, which reads the products table.',
    'GET /orders and POST /orders require a JWT issued by the Cognito user pool and checked by an API Gateway authorizer.',
    'POST /orders invokes order-processor, which is wired to the orders, products and inventory tables and can publish to the order-notifications SNS topic.',
    'GET /orders invokes get-orders, which reads the orders table.',
    'Two background functions, order-worker and analytics-processor, are wired to the orders and analytics tables.',
    'All functions log to CloudWatch Logs. A CloudWatch alarm on order-processor errors notifies an SNS topic that sends email.',
    'Two S3 buckets hold the data lake (with a lifecycle policy) and user content. Everything is provisioned from Terraform.',
  ],
};

/**
 * MediTrack: drawn from .github/workflows/build-and-push.yml, deploy-to-aks.yml,
 * docker-compose.yml and k8s-manifests/ in github.com/Maverics-Seneca/Capstone-Project.
 */
export const meditrackDiagram: DiagramSpec = {
  id: 'meditrack',
  title: 'MediTrack delivery pipeline and runtime architecture',
  description:
    'A push to main triggers a GitHub Actions workflow that builds seven images into Azure Container Registry, then a second workflow deploys them to an AKS namespace. Users reach a React front end through a load balancer; a middleware gateway routes to five internal services backed by Firebase.',
  width: 1180,
  height: 520,
  groups: [
    { label: 'AKS cluster, namespace maveric', x: 200, y: 150, w: 800, h: 356 },
  ],
  nodes: [
    { id: 'push', label: 'Push to main', sub: 'git', icon: 'git-commit-horizontal', x: 20, y: 34, w: 150, external: true, note: 'A push that touches service, middleware or front-end code starts the build workflow.' },
    { id: 'build', label: 'Build and push', sub: 'GitHub Actions', icon: 'hammer', x: 230, y: 34, note: 'Clones the repo with submodules and builds and pushes seven images.' },
    { id: 'acr', label: 'Container Registry', sub: 'Azure ACR', icon: 'package', x: 440, y: 34, note: 'Holds the images for all seven components.' },
    { id: 'deploy', label: 'Deploy to AKS', sub: 'GitHub Actions', icon: 'rocket', x: 650, y: 34, note: 'Runs after a successful build: creates the namespace if needed, refreshes secrets, applies manifests and waits for the load balancer IP.' },
    { id: 'secrets', label: 'GitHub secrets', sub: 'encrypted', icon: 'lock-keyhole', x: 860, y: 34, w: 170, note: 'Encrypted repository secrets, turned into a Kubernetes Secret at deploy time.' },

    { id: 'users', label: 'Users', sub: 'web browser', icon: 'users', x: 20, y: 300, w: 150, external: true, note: 'Patients and caretakers reach the app through the load balancer public IP.' },
    { id: 'lb', label: 'frontend-service', sub: 'LoadBalancer :80', icon: 'network', x: 220, y: 300, note: 'The only Service of type LoadBalancer. Everything else is ClusterIP.' },
    { id: 'frontend', label: 'Front end', sub: 'React :3000', icon: 'app-window', x: 410, y: 300, note: 'Web UI container.' },
    { id: 'middleware', label: 'Middleware', sub: 'Express, JWT check', icon: 'shield-check', x: 600, y: 300, note: 'API gateway. Verifies JWTs and routes requests to the services.' },

    { id: 's-auth', label: 'auth-service', sub: ':4000', icon: 'box', x: 800, y: 168, h: 50, note: 'Node.js service for sign-in and tokens.' },
    { id: 's-med', label: 'medication-service', sub: ':4002', icon: 'box', x: 800, y: 236, h: 50, note: 'Node.js service for medication records.' },
    { id: 's-care', label: 'caretaker-service', sub: ':4004', icon: 'box', x: 800, y: 304, h: 50, note: 'Node.js service for caretaker access.' },
    { id: 's-rem', label: 'reminder-service', sub: ':4005', icon: 'box', x: 800, y: 372, h: 50, note: 'Node.js service for dose reminders.' },
    { id: 's-scrape', label: 'scraper-service', sub: ':4006', icon: 'box', x: 800, y: 440, h: 50, note: 'Python service for medicine information lookup.' },

    { id: 'firebase', label: 'Firebase', sub: 'Auth + Firestore', icon: 'flame', x: 1020, y: 300, w: 150, external: true, note: 'Managed identity and document database shared by the services.' },
  ],
  edges: [
    { from: 'push', to: 'build' },
    { from: 'build', to: 'acr' },
    { from: 'acr', to: 'deploy' },
    { from: 'secrets', to: 'deploy' },
    { from: 'deploy', to: 'middleware', fromSide: 'bottom', toSide: 'top', via: [[735, 130], [685, 130]], label: 'kubectl apply' },
    { from: 'acr', to: 'frontend', fromSide: 'bottom', toSide: 'top', via: [[525, 130], [495, 130]], dashed: true, label: 'image pull' },
    { from: 'users', to: 'lb' },
    { from: 'lb', to: 'frontend' },
    { from: 'frontend', to: 'middleware' },
    { from: 'middleware', to: 's-auth', bend: 785 },
    { from: 'middleware', to: 's-med', bend: 785 },
    { from: 'middleware', to: 's-care' },
    { from: 'middleware', to: 's-rem', bend: 785 },
    { from: 'middleware', to: 's-scrape', bend: 785 },
    { from: 's-auth', to: 'firebase', bend: 1005 },
    { from: 's-med', to: 'firebase', bend: 1005 },
    { from: 's-care', to: 'firebase' },
    { from: 's-rem', to: 'firebase', bend: 1005 },
    { from: 's-scrape', to: 'firebase', bend: 1005 },
  ],
  steps: [
    'A push to main starts the "Build and Push to ACR" workflow, which builds seven container images and pushes them to Azure Container Registry.',
    'When the build succeeds, the "Deploy to AKS" workflow loads the cluster credentials and app secrets from GitHub secrets, recreates the Kubernetes Secret and applies the manifests to the maveric namespace.',
    'Users reach the React front end through the frontend-service load balancer, the only public endpoint.',
    'The front end calls an Express middleware that verifies JWTs and routes to five internal services: auth, medication, caretaker, reminder and scraper.',
    'The services use Firebase Authentication and Firestore for identity and data.',
  ],
};

/** LiveOps Dashboard: concept only (resume: "operational reporting concept"). Generic on purpose. */
export const liveopsDiagram: DiagramSpec = {
  id: 'liveops',
  title: 'LiveOps Dashboard concept flow',
  description:
    'Concept only. Application metrics and logs flow into cloud monitoring, which raises alerts and feeds AWS data services that back a dashboard and automated reports for the support team.',
  width: 1080,
  height: 340,
  groups: [{ label: 'Concept, not deployed', x: 14, y: 14, w: 1052, h: 312, dashed: true }],
  nodes: [
    { id: 'app', label: 'Application', sub: 'metrics, logs', icon: 'server', x: 40, y: 130, note: 'The application being observed.' },
    { id: 'mon', label: 'Cloud monitoring', sub: 'collect + evaluate', icon: 'activity', x: 260, y: 130, note: 'Collects operational metrics and evaluates alert conditions.' },
    { id: 'data', label: 'AWS data services', sub: 'reporting data', icon: 'database', x: 480, y: 130, note: 'Stores reporting data for dashboards and reports.' },
    { id: 'alerts', label: 'Alerting', sub: 'thresholds', icon: 'bell-ring', x: 480, y: 250, h: 52, note: 'Notifies the team when a condition is breached.' },
    { id: 'dash', label: 'Dashboard', sub: 'current health', icon: 'layout-dashboard', x: 700, y: 50, note: 'One view of application performance.' },
    { id: 'reports', label: 'Automated reports', sub: 'scheduled', icon: 'file-text', x: 700, y: 170, note: 'Regular status reporting without manual queries.' },
    { id: 'team', label: 'Support team', sub: 'ops, support', icon: 'users', x: 900, y: 130, w: 150, external: true, note: 'The people the concept is built for.' },
  ],
  edges: [
    { from: 'app', to: 'mon' },
    { from: 'mon', to: 'data' },
    { from: 'mon', to: 'alerts', fromSide: 'bottom', toSide: 'left', via: [[345, 276]] },
    { from: 'data', to: 'dash', bend: 680 },
    { from: 'data', to: 'reports', bend: 680 },
    { from: 'dash', to: 'team', bend: 880 },
    { from: 'reports', to: 'team', bend: 880 },
    { from: 'alerts', to: 'team', fromSide: 'right', toSide: 'bottom', via: [[975, 276]] },
  ],
  steps: [
    'Concept only: nothing here is deployed.',
    'The application emits metrics and logs to cloud monitoring.',
    'Monitoring evaluates alert thresholds and notifies the support team.',
    'Reporting data lands in AWS data services, which back a dashboard and scheduled reports for the same team.',
  ],
};
