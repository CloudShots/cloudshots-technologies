export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: 'cloud-migration-services',
    title: 'Cloud Migration Services',
    shortDescription:
      'Seamlessly migrate your workloads to AWS, Azure, or Google Cloud with zero downtime.',
    longDescription:
      'Our cloud migration services help enterprises move applications, data, and infrastructure to leading cloud platforms with minimal disruption. We assess your current environment, design a migration strategy, and execute the transition using proven methodologies like rehost, replatform, and refactor. Whether you are moving from on-premise to cloud or between cloud providers, our certified engineers ensure security, compliance, and performance at every step.',
    icon: 'Cloud',
    features: [
      'Workload assessment and discovery',
      'Lift-and-shift (rehost) migration',
      'Application replatforming and refactoring',
      'Database migration and synchronization',
      'Post-migration optimization and tuning',
    ],
    benefits: [
      'Reduce infrastructure costs by up to 40%',
      'Achieve near-zero downtime during migration',
      'Improve scalability and elasticity',
      'Enhance disaster recovery capabilities',
    ],
  },
  {
    slug: 'aws-managed-services',
    title: 'AWS Managed Services',
    shortDescription:
      '24/7 management and optimization of your AWS environment by certified architects.',
    longDescription:
      'We provide round-the-clock management of your AWS infrastructure, covering monitoring, security patching, cost optimization, backup, and performance tuning. Our team of AWS-certified solutions architects acts as an extension of your IT department, ensuring your cloud environment runs efficiently, securely, and cost-effectively at all times.',
    icon: 'Server',
    features: [
      '24/7 infrastructure monitoring and alerting',
      'Security patch management and compliance',
      'Cost optimization and rightsizing recommendations',
      'Automated backup and disaster recovery',
      'AWS Well-Architected Framework reviews',
    ],
    benefits: [
      'Cut AWS spend by 25-35% through optimization',
      'Eliminate 3 AM alerts with proactive monitoring',
      'Meet compliance requirements (SOC 2, ISO 27001, HIPAA)',
      'Free your team to focus on product, not operations',
    ],
  },
  {
    slug: 'azure-managed-services',
    title: 'Azure Managed Services',
    shortDescription:
      'End-to-end management of Microsoft Azure with enterprise-grade security.',
    longDescription:
      'Our Azure managed services cover the full lifecycle of your Microsoft Azure environment. From initial landing zone design to ongoing operations, we handle monitoring, security, governance, cost management, and hybrid connectivity so your organization can leverage Azure with confidence.',
    icon: 'Server',
    features: [
      'Azure landing zone and governance design',
      'Azure Security Center and Sentinel management',
      'Hybrid connectivity (ExpressRoute, VPN, SD-WAN)',
      'Cost management and budget alerting',
      'Azure DevOps pipeline automation',
    ],
    benefits: [
      'Strengthen security posture with continuous monitoring',
      'Optimize Azure spend with actionable insights',
      'Simplify hybrid and multi-cloud connectivity',
      'Accelerate DevOps adoption with CI/CD automation',
    ],
  },
  {
    slug: 'google-cloud-managed-services',
    title: 'Google Cloud Managed Services',
    shortDescription:
      'Expert management of Google Cloud Platform with a focus on data and AI.',
    longDescription:
      'We manage your Google Cloud Platform environment with a specialization in data engineering, machine learning, and analytics. Our GCP-certified engineers handle infrastructure, security, BigQuery, Vertex AI, and GKE so you can unlock the full potential of Google Cloud.',
    icon: 'Server',
    features: [
      'GKE (Google Kubernetes Engine) management',
      'BigQuery optimization and cost control',
      'Vertex AI and ML pipeline operations',
      'Cloud Security Command Center monitoring',
      'VPC networking and firewall management',
    ],
    benefits: [
      'Accelerate data-driven decision making',
      'Reduce BigQuery costs with partitioning and clustering',
      'Operate ML models in production with confidence',
      'Maintain compliance with GCP security best practices',
    ],
  },
  {
    slug: 'devops-automation-services',
    title: 'DevOps Automation Services',
    shortDescription:
      'Implement CI/CD pipelines, Infrastructure as Code, and GitOps for faster delivery.',
    longDescription:
      'Our DevOps automation services help enterprises ship software faster and more reliably. We design and implement CI/CD pipelines, Infrastructure as Code with Terraform, GitOps workflows, and container orchestration with Kubernetes. The result is a culture of automation that reduces manual effort, eliminates errors, and accelerates time-to-market.',
    icon: 'GitBranch',
    features: [
      'CI/CD pipeline design (Jenkins, GitLab, GitHub Actions)',
      'Infrastructure as Code with Terraform and Ansible',
      'Kubernetes deployment and Helm chart management',
      'GitOps with ArgoCD or Flux',
      'Observability stack (Prometheus, Grafana, ELK)',
    ],
    benefits: [
      'Reduce deployment time from hours to minutes',
      'Achieve 99.9% deployment success rate',
      'Eliminate configuration drift with IaC',
      'Improve developer productivity and morale',
    ],
  },
  {
    slug: 'kubernetes-consulting-services',
    title: 'Kubernetes Consulting Services',
    shortDescription:
      'Architect, deploy, and manage Kubernetes clusters for production workloads.',
    longDescription:
      'We help enterprises adopt Kubernetes the right way — from cluster architecture and multi-tenancy design to security, networking, and day-2 operations. Whether you need EKS, AKS, GKE, or self-managed clusters, our CNCF-certified consultants ensure your container platform is production-ready and scalable.',
    icon: 'Boxes',
    features: [
      'Kubernetes cluster architecture and design',
      'Multi-cluster and multi-tenancy strategies',
      'RBAC, network policies, and Pod Security Standards',
      'Service mesh (Istio, Linkerd) implementation',
      'Cluster autoscaling and resource optimization',
    ],
    benefits: [
      'Run production workloads with confidence',
      'Improve resource utilization by 30-50%',
      'Enforce security with network policies and RBAC',
      'Simplify traffic management with a service mesh',
    ],
  },
  {
    slug: 'cloud-security-services',
    title: 'Cloud Security Services',
    shortDescription:
      'Protect your cloud infrastructure with zero-trust architecture and continuous monitoring.',
    longDescription:
      'Our cloud security services help enterprises build a zero-trust security posture across AWS, Azure, and GCP. We conduct security assessments, implement guardrails, manage identity and access, and provide 24/7 threat detection and response so your cloud environment stays secure and compliant.',
    icon: 'ShieldCheck',
    features: [
      'Cloud security posture management (CSPM)',
      'Zero-trust network architecture design',
      'IAM policy review and least-privilege enforcement',
      'SIEM and SOAR implementation',
      'Compliance audits (SOC 2, ISO 27001, GDPR, HIPAA)',
    ],
    benefits: [
      'Detect and respond to threats in real time',
      'Pass compliance audits with confidence',
      'Reduce blast radius with least-privilege IAM',
      'Strengthen security without slowing down teams',
    ],
  },
  {
    slug: 'cloud-cost-optimization',
    title: 'Cloud Cost Optimization',
    shortDescription:
      'Reduce your cloud bill by 30% with rightsizing, reserved instances, and FinOps.',
    longDescription:
      'Our cloud cost optimization service identifies waste, recommends rightsizing, and implements FinOps practices that deliver immediate and ongoing savings. We provide a detailed cost analysis, implement savings plans and reserved instances, and set up guardrails to prevent overspending.',
    icon: 'TrendingDown',
    features: [
      'Comprehensive cloud spend analysis',
      'Rightsizing recommendations for compute and storage',
      'Reserved instance and savings plan strategy',
      'FinOps culture and tooling implementation',
      'Budget alerts and automated cost guardrails',
    ],
    benefits: [
      'Save 25-40% on your monthly cloud bill',
      'Gain visibility into unit economics',
      'Prevent budget overruns with automated alerts',
      'Build a culture of cost accountability',
    ],
  },
  {
    slug: 'data-engineering-services',
    title: 'Data Engineering Services',
    shortDescription:
      'Build scalable data pipelines, lakes, and warehouses on the cloud.',
    longDescription:
      'We design and build modern data platforms on the cloud — from data ingestion and ETL/ELT pipelines to data lakes, warehouses, and real-time streaming. Our data engineers help you turn raw data into actionable insights using tools like Snowflake, Databricks, BigQuery, and Redshift.',
    icon: 'Database',
    features: [
      'Data lake and warehouse architecture',
      'ETL/ELT pipeline design and automation',
      'Real-time streaming with Kafka and Kinesis',
      'Data quality, governance, and cataloging',
      'Analytics and BI dashboard development',
    ],
    benefits: [
      'Make faster, data-driven decisions',
      'Eliminate data silos across the organization',
      'Improve data quality and trustworthiness',
      'Scale analytics without scaling costs linearly',
    ],
  },
  {
    slug: 'ai-ml-services',
    title: 'AI & ML Services',
    shortDescription:
      'Deploy machine learning models and AI solutions that drive business value.',
    longDescription:
      'Our AI and ML services help enterprises move from experimentation to production. We build ML pipelines, deploy models with MLOps best practices, and implement generative AI solutions using LLMs. From predictive analytics to computer vision, we turn your data into intelligent applications.',
    icon: 'BrainCircuit',
    features: [
      'ML model development and training',
      'MLOps pipeline and model lifecycle management',
      'Generative AI and LLM application development',
      'Computer vision and NLP solutions',
      'AI model monitoring and drift detection',
    ],
    benefits: [
      'Unlock new revenue streams with AI',
      'Automate decisions with predictive models',
      'Reduce model deployment time by 60%',
      'Maintain model accuracy with drift monitoring',
    ],
  },
  {
    slug: 'disaster-recovery-services',
    title: 'Disaster Recovery Services',
    shortDescription:
      'Ensure business continuity with cloud-based disaster recovery solutions.',
    longDescription:
      'We design and implement disaster recovery strategies that keep your business running during outages. From warm standby to multi-region active-active architectures, we help you define RTO and RPO objectives, automate failover, and test your DR plan regularly.',
    icon: 'LifeBuoy',
    features: [
      'DR strategy and architecture design',
      'Multi-region and multi-cloud replication',
      'Automated failover and failback',
      'DR testing and tabletop exercises',
      'Backup and restore automation',
    ],
    benefits: [
      'Minimize downtime with defined RTO/RPO',
      'Protect revenue during outages',
      'Meet regulatory DR requirements',
      'Test your DR plan with confidence',
    ],
  },
  {
    slug: 'cloud-infrastructure-audit',
    title: 'Cloud Infrastructure Audit',
    shortDescription:
      'Get a comprehensive health, security, and cost audit of your cloud environment.',
    longDescription:
      'Our cloud infrastructure audit provides a 360-degree view of your cloud environment. We assess architecture, security, cost, performance, and compliance against industry best practices and provide a prioritized roadmap for improvement.',
    icon: 'ClipboardCheck',
    features: [
      'Architecture and design review',
      'Security and compliance assessment',
      'Cost analysis and optimization roadmap',
      'Performance and scalability evaluation',
      'Well-Architected Framework assessment',
    ],
    benefits: [
      'Identify risks before they become incidents',
      'Get a clear, prioritized improvement roadmap',
      'Benchmark against industry best practices',
      'Justify cloud investments to stakeholders',
    ],
  },
];

export const metroCities = [
  'Bangalore',
  'Mumbai',
  'Delhi',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'Gurgaon',
  'Noida',
];

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServicePages(): { slug: string; title: string; city: string }[] {
  const pages: { slug: string; title: string; city: string }[] = [];
  for (const service of services) {
    pages.push({ slug: service.slug, title: service.title, city: '' });
    for (const city of metroCities) {
      const slugWithCity = `${service.slug}-${city.toLowerCase().replace(/\s+/g, '-')}`;
      pages.push({ slug: slugWithCity, title: `${service.title} in ${city}`, city });
    }
  }
  return pages;
}
