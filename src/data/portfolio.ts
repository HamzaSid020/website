/**
 * Single source of truth for site content.
 * Every claim here must trace to the resume (public/Hamza_Siddiqui_Resume.pdf)
 * or to a file in the linked repositories. Do not add metrics that are not in those sources.
 */
import type { DiagramSpec } from '../components/diagrams/types';
import { ecommerceDiagram, meditrackDiagram, liveopsDiagram } from './diagrams';

export const profile = {
  name: 'Hamza Ahmed Siddiqui',
  shortName: 'Hamza Siddiqui',
  headline: 'Cloud and DevOps engineer who automates AWS infrastructure and troubleshoots what runs on it.',
  summary:
    'AWS Certified with 3+ years across software engineering, cloud infrastructure and automation in enterprise and supply chain technology. I work with Terraform, Docker, GitHub Actions and serverless AWS, and much of my work is troubleshooting: reading logs, tracing failures to a root cause and documenting the fix.',
  location: 'Mississauga, ON',
  openTo: [
    'Cloud Engineer',
    'DevOps Engineer',
    'Cloud Support Engineer',
    'Site Reliability Engineer',
    'Cloud Operations Engineer',
    'AWS Data & Analytics Support',
    'Application Support Engineer',
  ],
  email: 'hamzahmedsiddiqui@outlook.com',
  phone: '+1 (548) 384-4433',
  phoneHref: 'tel:+15483844433',
  resume: 'Hamza_Siddiqui_Resume.pdf',
  links: {
    github: 'https://github.com/HamzaSid020',
    linkedin: 'https://www.linkedin.com/in/hamzahmedsiddiqui/',
    instagram: 'https://www.instagram.com/hamz.sidd/',
    facebook: 'https://www.facebook.com/HamzaSiddiqui020',
  },
} as const;

export const about = [
  'I started in robotics engineering at the University of Essex, moved into enterprise software at Dematic in Manchester, and then retrained in Canada through graduate certificates in computer applications development (Conestoga) and cloud architecture and administration (Seneca).',
  'Today my work sits between infrastructure and the applications running on it: provisioning AWS resources with reusable Terraform, wiring CI/CD with GitHub Actions, and diagnosing failures across logs, configuration and service integrations. That mix of building and troubleshooting is why I am looking at cloud, DevOps, SRE and support roles.',
];

export interface SkillGroup {
  title: string;
  /** Simple Icons / Lucide names for the most representative tools. */
  icons?: { name: string; label: string }[];
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Cloud platforms',
    icons: [
      { name: 'simple-icons:amazonwebservices', label: 'AWS' },
      { name: 'simple-icons:microsoftazure', label: 'Microsoft Azure' },
    ],
    items: ['AWS: EC2, S3, Lambda, IAM, VPC, CloudWatch, Glue, Athena, DynamoDB, API Gateway, Cognito', 'Amazon EKS, ECS, RDS, Route 53', 'Microsoft Azure'],
  },
  {
    title: 'Infrastructure and automation',
    icons: [
      { name: 'simple-icons:terraform', label: 'Terraform' },
      { name: 'simple-icons:docker', label: 'Docker' },
      { name: 'simple-icons:kubernetes', label: 'Kubernetes' },
      { name: 'simple-icons:ansible', label: 'Ansible' },
      { name: 'simple-icons:helm', label: 'Helm' },
    ],
    items: ['Terraform', 'Docker', 'Kubernetes (project experience)', 'Ansible', 'Helm', 'AWS CloudFormation', 'Infrastructure as Code, cloud provisioning'],
  },
  {
    title: 'CI/CD and version control',
    icons: [
      { name: 'simple-icons:githubactions', label: 'GitHub Actions' },
      { name: 'simple-icons:git', label: 'Git' },
      { name: 'simple-icons:jenkins', label: 'Jenkins' },
    ],
    items: ['GitHub Actions', 'Git', 'Jenkins', 'Build and release automation', 'Deployment workflows'],
  },
  {
    title: 'Programming and scripting',
    icons: [
      { name: 'simple-icons:python', label: 'Python' },
      { name: 'simple-icons:typescript', label: 'TypeScript' },
      { name: 'simple-icons:nodedotjs', label: 'Node.js' },
      { name: 'simple-icons:gnubash', label: 'Bash' },
    ],
    items: ['Python', 'TypeScript', 'JavaScript', 'Node.js', 'SQL', 'PowerShell', 'Bash'],
  },
  {
    title: 'Operating systems and networking',
    icons: [
      { name: 'simple-icons:linux', label: 'Linux' },
      { name: 'simple-icons:ubuntu', label: 'Ubuntu' },
    ],
    items: ['Linux, Ubuntu', 'TCP/IP, DNS, HTTP/HTTPS, SSH', 'Load balancing, subnets, security groups'],
  },
  {
    title: 'Monitoring and observability',
    icons: [
      { name: 'simple-icons:prometheus', label: 'Prometheus' },
      { name: 'simple-icons:grafana', label: 'Grafana' },
    ],
    items: ['Amazon CloudWatch', 'Prometheus, Grafana', 'Operational dashboards and alerting', 'Application troubleshooting', 'Root cause analysis'],
  },
  {
    title: 'Security and DevSecOps',
    icons: [{ name: 'lucide:shield-check', label: 'Security' }],
    items: ['AWS IAM, least-privilege access', 'RBAC', 'JWT authentication', 'AWS Secrets Manager', 'Vulnerability scanning'],
  },
  {
    title: 'Databases and data engineering',
    icons: [
      { name: 'simple-icons:postgresql', label: 'PostgreSQL' },
      { name: 'simple-icons:amazondynamodb', label: 'DynamoDB' },
    ],
    items: ['SQL Server', 'PostgreSQL', 'DynamoDB', 'ETL and data pipelines', 'Query optimization'],
  },
  {
    title: 'Software engineering',
    icons: [{ name: 'lucide:workflow', label: 'Architecture' }],
    items: ['REST APIs', 'Microservices', 'Serverless architecture', 'Enterprise integration', 'Agile / Scrum'],
  },
];

export interface Role {
  title: string;
  org: string;
  place?: string;
  start: string;
  end: string;
  /** ISO-ish for <time datetime>. */
  startISO: string;
  endISO?: string;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: 'Cloud Engineering / DevOps Projects',
    org: 'Opentech Solutions',
    start: 'Jan 2025',
    end: 'Present',
    startISO: '2025-01',
    bullets: [
      'Automated cloud infrastructure provisioning with reusable Terraform configurations, improving deployment consistency and reducing manual configuration.',
      'Implemented CI/CD pipelines with GitHub Actions to streamline application builds and deployments.',
      'Diagnosed and resolved infrastructure and application failures by analyzing system logs, configurations and service integrations.',
      'Configured and managed AWS resources to support application deployment, infrastructure provisioning and environment requirements.',
      'Wrote reusable automation scripts to cut repetitive infrastructure configuration work.',
      'Worked with cross-functional engineering teams across concurrent cloud projects, translating requirements into infrastructure and automation.',
      'Created and maintained infrastructure documentation for repeatable deployments and troubleshooting.',
    ],
  },
  {
    title: 'Cloud Developer',
    org: 'Ecomtent',
    place: 'Toronto, Canada',
    start: 'Jan 2025',
    end: 'Mar 2025',
    startISO: '2025-01',
    endISO: '2025-03',
    bullets: [
      'Developed AWS cloud integration workflows with Node.js, TypeScript and Terraform for automated data ingestion and processing.',
      'Integrated AWS Glue, Amazon Athena, Amazon S3 and DynamoDB for cloud-based data processing and downstream analytics.',
      'Wrote reusable TypeScript automation scripts for serverless workflows, reducing reliance on manual execution.',
      'Supported infrastructure provisioning through Terraform, improving consistency across environments.',
      'Investigated data pipeline failures and processing bottlenecks through application debugging and integration troubleshooting.',
      'Supported CI/CD workflows and deployment troubleshooting.',
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Chemical 101',
    place: 'Toronto, Canada',
    start: 'Oct 2023',
    end: 'Jan 2024',
    startISO: '2023-10',
    endISO: '2024-01',
    bullets: [
      'Engineered automated data extraction workflows in JavaScript and Node.js to collect structured research information from external sources.',
      'Implemented browser automation and proxy-based integrations to make data collection repeatable.',
      'Investigated and resolved extraction and processing failures through systematic debugging.',
      'Structured and transformed collected datasets for downstream research and analytics.',
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Dematic',
    place: 'Manchester, UK',
    start: 'Jan 2022',
    end: 'Aug 2023',
    startISO: '2022-01',
    endISO: '2023-08',
    bullets: [
      'Contributed to the Central Technology Hub initiative, integrating legacy enterprise applications and centralized business systems in the supply chain technology sector.',
      'Developed REST API and ETL-based integrations for data exchange across enterprise applications.',
      'Optimized complex SQL in SQL Server and PostgreSQL using indexing, schema improvements and query tuning.',
      'Troubleshot application and data integration issues by analyzing queries, application logic and service interfaces.',
      'Supported modernization of legacy software toward a service-oriented architecture.',
      'Contributed to the migration from Mercurial to Git.',
    ],
  },
];

export interface CaseSection {
  heading: 'Problem' | 'Architecture' | 'Implementation' | 'Automation' | 'Security' | 'Outcomes';
  body?: string;
  points?: string[];
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  summary: string;
  status?: string;
  team?: string;
  tech: string[];
  links: { label: string; href: string }[];
  diagram: DiagramSpec;
  sections: CaseSection[];
}

export const projects: Project[] = [
  {
    id: 'ecommerce-analytics',
    title: 'E-Commerce Analytics Platform',
    kind: 'AWS serverless, Terraform',
    summary:
      'A serverless e-commerce backend on AWS (public product catalogue, authenticated orders and order analytics storage), defined end to end in Terraform so the whole environment can be created, tested and destroyed from the command line.',
    tech: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'S3', 'SNS', 'CloudWatch', 'Terraform', 'Python', 'PowerShell'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/HamzaSid020/aws-ecommerce-analytics' }],
    diagram: ecommerceDiagram,
    sections: [
      {
        heading: 'Problem',
        body: 'Build the backend for an online store without managing servers, keep order endpoints private to signed-in customers, and make the environment reproducible: anyone with AWS credentials should be able to stand it up and tear it down without clicking through the console.',
      },
      {
        heading: 'Architecture',
        points: [
          'API Gateway REST API with three routes: GET /products is public; GET and POST /orders sit behind a Cognito user pool authorizer.',
          'Five Python Lambda functions (get-products, get-orders, order-processor, order-worker, analytics-processor), each wired to only the tables it needs through environment variables.',
          'Four on-demand DynamoDB tables: products, orders, inventory and analytics.',
          'S3 data lake bucket with a lifecycle policy (Standard-IA at 30 days, Glacier at 60, expiry at 365) plus a user-content bucket.',
          'SNS topics for order notifications and operational alerts.',
        ],
      },
      {
        heading: 'Implementation',
        body: '47 AWS resources split across Terraform files by concern (api-gateway, cognito, dynamodb, lambda, notifications, s3), with variables for region, environment and project name so the same code produces isolated environments.',
      },
      {
        heading: 'Automation',
        points: [
          'One deploy script packages all five Lambda functions with their dependencies, applies Terraform, seeds sample products and creates a test user.',
          'An end-to-end test script signs in through Cognito to get a JWT, calls the public and protected endpoints, then checks DynamoDB data and CloudWatch logs.',
          'A cleanup command destroys every resource so nothing is left running after a test.',
        ],
      },
      {
        heading: 'Security',
        points: [
          'Order routes require a valid Cognito JWT; only the product catalogue is anonymous.',
          'The Lambda IAM policy is scoped to the four table ARNs and a single SNS topic rather than wildcard resources.',
          'Server-side encryption and versioning on the data lake and Terraform state buckets; public access blocked on the state bucket.',
          'Point-in-time recovery enabled on the orders table.',
          'A CloudWatch alarm sends an email alert through SNS when order-processor errors exceed five in two consecutive five-minute periods.',
        ],
      },
      {
        heading: 'Outcomes',
        points: [
          '47 AWS resources, 5 Lambda functions and 4 DynamoDB tables managed as code.',
          'A complete environment deploys in under 10 minutes from a single command.',
          'Sized to run inside the AWS Free Tier for testing and destroyed afterwards.',
        ],
      },
    ],
  },
  {
    id: 'meditrack',
    title: 'MediTrack',
    kind: 'Cloud-native microservices on Kubernetes',
    summary:
      'A medication management platform where patients track doses and reminders and caretakers can follow along. Built as a Seneca capstone: containerized microservices deployed to Azure Kubernetes Service through GitHub Actions.',
    team: 'Team capstone, 5 contributors',
    tech: ['Node.js', 'Python', 'React', 'Docker', 'Kubernetes (AKS)', 'Azure Container Registry', 'Terraform', 'GitHub Actions', 'Firebase'],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/Maverics-Seneca/Capstone-Project' },
      { label: 'Demo video', href: 'https://www.youtube.com/watch?v=dkDvUmeWc_s' },
      { label: 'Presentation', href: 'https://www.youtube.com/watch?v=Yfp7UqUJ9O4' },
    ],
    diagram: meditrackDiagram,
    sections: [
      {
        heading: 'Problem',
        body: 'People on several medications, and the family members who help them, need one place to record prescriptions, get dose reminders and share access, without passing around spreadsheets or paper lists.',
      },
      {
        heading: 'Architecture',
        points: [
          'A React front end behind a Kubernetes LoadBalancer service: the only component exposed publicly.',
          'An Express middleware layer acting as the API gateway and verifying JWTs before routing to services.',
          'Five backend services (auth, medication, caretaker, reminder and scraper) running as separate Deployments with internal ClusterIP services.',
          'Firebase Authentication and Firestore for identity and application data.',
        ],
      },
      {
        heading: 'Implementation',
        body: 'Each component has its own Dockerfile. Docker Compose runs the full stack on a shared network for local development, and Kubernetes manifests define a Deployment and Service per component in a dedicated namespace.',
      },
      {
        heading: 'Automation',
        points: [
          '"Build and Push to ACR" workflow: on every push to main, builds all seven images and pushes them to Azure Container Registry.',
          '"Deploy to AKS" workflow: runs after a successful build, creates the namespace if needed, refreshes Kubernetes secrets, applies the manifests and waits for the load balancer IP.',
          'Infrastructure automation with Terraform alongside the CI/CD pipelines.',
        ],
      },
      {
        heading: 'Security',
        points: [
          'Credentials (JWT secret, Firebase service account, email API key) live in GitHub encrypted secrets and are injected as Kubernetes Secrets at deploy time, never baked into images.',
          'Only the front end has a public endpoint; every backend service is cluster-internal.',
          'JWT verification in the middleware, and per-service CORS origins.',
        ],
      },
      {
        heading: 'Outcomes',
        points: [
          'A push to main rebuilds and redeploys the whole platform to AKS without manual steps.',
          'Consistent containers from a laptop (Compose) to the cluster (AKS).',
          'Delivered and demonstrated as the team capstone; recordings are linked above.',
        ],
      },
    ],
  },
  {
    id: 'liveops',
    title: 'LiveOps Dashboard',
    kind: 'Cloud monitoring and reporting concept',
    status: 'Concept, not deployed',
    summary:
      'A design concept for operational reporting: bringing application metrics, alerts and scheduled reports into one view so support and operations teams can see how an application is performing without digging through consoles.',
    tech: ['AWS data services', 'Cloud monitoring', 'Alerting', 'Dashboards'],
    links: [],
    diagram: liveopsDiagram,
    sections: [
      {
        heading: 'Problem',
        body: 'Operational signals for an application are often spread across logs, metrics and ad-hoc queries. Support teams need one place that shows current health, raises alerts and produces regular reports.',
      },
      {
        heading: 'Architecture',
        body: 'Application metrics and logs flow into cloud monitoring, which raises alerts and feeds AWS data services. Those services back an operational dashboard and automated reports.',
      },
      {
        heading: 'Implementation',
        body: 'This is a concept and reporting workflow, not a deployed system, and there is no public repository. It is included because it is listed on my resume, and it is labelled honestly here.',
      },
      {
        heading: 'Automation',
        body: 'Explored automated alerting and automated reporting so routine status updates do not depend on someone running queries by hand.',
      },
      {
        heading: 'Security',
        body: 'Not specified in the concept yet. Access control for monitoring data would need to be designed before any build.',
      },
      {
        heading: 'Outcomes',
        body: 'A defined set of operational metrics, alerting rules and report flows to build from. No production metrics are claimed.',
      },
    ],
  },
];

export interface Certification {
  name: string;
  code?: string;
  issuer: string;
  status: string;
  verify?: string;
}

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    code: 'SAA-C03',
    issuer: 'Amazon Web Services',
    status: 'Valid through May 2029',
    verify: 'https://www.credly.com/badges/fb1f4e97-91ff-4c94-abb4-361eaed54591',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'Valid through September 2027',
    verify: 'https://www.credly.com/badges/073eace6-cf03-4814-86ed-96c3c0fe1a50',
  },
  {
    name: 'AWS Certified: Agentic AI Foundations',
    issuer: 'Amazon Web Services',
    status: 'Issued April 2026',
  },
];

export const training: { name: string; issuer: string; href?: string }[] = [
  { name: 'AWS SimuLearn: Solutions Architect', issuer: 'AWS Training', href: 'https://www.credly.com/badges/c3e6c4f3-d465-4e33-b6c9-60cd58c6ac42' },
  { name: 'AWS Academy Graduate: Cloud Foundations', issuer: 'AWS Academy', href: 'https://www.credly.com/badges/f7513856-17e3-4d40-b133-4314596dfa02' },
  { name: 'CCNA Routing and Switching', issuer: 'Cisco Networking Academy', href: 'https://shorturl.at/novxF' },
  { name: 'Introduction to GraphQL and Apollo Server', issuer: 'CodeSignal', href: 'https://codesignal.com/learn/certificates/cmbxaoqqa00gcjr04unt8z15k/courses/753' },
];

export const education = [
  { credential: 'Graduate Certificate, Cloud Architecture and Administration', school: 'Seneca College', place: 'Toronto, Canada', year: '2025' },
  { credential: 'Graduate Certificate, Computer Applications Development', school: 'Conestoga College', place: 'Ontario, Canada', year: '2024' },
  { credential: 'Bachelor of Engineering, Robotic Engineering', school: 'University of Essex', place: 'United Kingdom', year: '2021' },
];

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];
