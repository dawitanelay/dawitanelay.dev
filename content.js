// ============================================================
//  SITE CONTENT — edit this file to update your website
// ============================================================
//
//  BLOG  → add an object to SITE.blog  (see examples below)
//  BOOKS → add an object to SITE.books (see examples below)
//
// ============================================================

const SITE = {

  profile: {
    name:     "Dawit Mezemir Anelay",
    title:    "Senior DevOps Engineer · Cloud & Platform Engineer",
    subtitle: "MSc Computer Science (AI)",
    photo:    "https://github.com/dawitanelay.png",
  },

  contact: {
    email:    "dawit12mezemir@gmail.com",
    phone:    "+39 393 678 7356",
    linkedin: { url: "https://linkedin.com/in/dawit-anelay",  label: "linkedin.com/in/dawit-anelay" },
    github:   { url: "https://github.com/dawitanelay",        label: "github.com/dawitanelay" },
    location: "Italy",
  },

  about: [
    "Senior DevOps and Cloud Engineer with 5+ years of experience, specializing in Azure Kubernetes (AKS) platform engineering for regulated, production lottery platforms. Leading the move to GitOps with ArgoCD, including RBAC design and OIDC SSO (Keycloak, Entra ID). Built an end-to-end container supply-chain security chain (Mend scanning, Cosign signing, Kyverno admission enforcement). Strong in Terraform, multi-repo CI/CD with GitHub Actions and Jenkins, cloud security (NSG, CMK, Private Endpoints, Key Vault), ELK/Prometheus observability, and cost optimization.",
    "MSc in Computer Science (Artificial Intelligence) from the University of Pisa, with coursework in Machine Learning, Data Mining, Parallel and Distributed Systems, Intelligent Systems for Pattern Recognition, and Advanced Software Engineering. Thesis focused on short-term forecasting and anomaly detection for virtualized network functions, developed in collaboration with Vodafone.",
  ],

  // A job can use flat `bullets`, or `groups` of { heading, bullets }.
  // Wrap a lead phrase in **double asterisks** to render it bold.
  experience: [
    {
      role:     "Senior DevOps & Cloud Engineer",
      company:  "IGT",
      location: "Remote",
      period:   "Oct. 2022 – Present",
      summary:  "Platform engineering for the eDraw and Second Chance lottery platforms on Azure AKS",
      groups: [
        {
          heading: "GitOps & Platform Access",
          bullets: [
            "**Leading the migration from pipeline-driven Helm releases to GitOps with ArgoCD** on AKS, following a five-phase roadmap so that Git is the single source of truth for cluster state.",
            "**Designed the ArgoCD RBAC model**: one AppProject per environment, with least-privilege roles that mirror the existing AAD-group-based Kubernetes RBAC, keeping access consistent and auditable from cluster to UI.",
            "**Integrated ArgoCD SSO via OIDC with Keycloak and Azure AD (Entra ID)**, mapping identity-provider groups to ArgoCD roles so no local accounts or shared admin credentials are needed.",
          ],
        },
        {
          heading: "Supply-Chain Security & Cloud Security",
          bullets: [
            "**Built an end-to-end container supply-chain pipeline**: images are scanned with Mend, signed with Cosign using keys held in Azure Key Vault, verified, and only then pushed to the production ACR. Vulnerable images are blocked and sent back for remediation.",
            "**Enforced image provenance with Kyverno**: an admission policy in Enforce mode rejects any image that is not Cosign-signed, so only verified images can run on the AKS clusters.",
            "Implemented secure network architecture: NSGs across AKS, databases and Jenkins; private Key Vaults with Private Endpoints; DDoS protection; and TLS exposure through Front Door.",
            "Introduced Customer Managed Keys (CMK) for AKS disks, PostgreSQL and Storage Accounts, automating key creation, permissions and rotation policies with Terraform and Azure CLI to meet encryption and compliance requirements.",
            "Managed the secrets lifecycle (rotation, Key Vault integration, sync tuning), including automated certificate rotation and OAuth/Grafana credential rotation.",
          ],
        },
        {
          heading: "Infrastructure, Reliability & Cost",
          bullets: [
            "Designed and deployed Azure infrastructure (AKS, PostgreSQL, Front Door, Key Vault, Storage) with Terraform, including full environment setup for production support and multi-storage-account architectures using Azure Blob/File CSI drivers.",
            "Tuned the AKS cluster autoscaler and added alerting for scaling limits, **cutting over-provisioned node costs by ~20%**.",
            "Improved Kubernetes reliability with liveness/readiness probes, fixed Zookeeper health checks, and pod distribution enforced through anti-affinity and the descheduler.",
            "Led the PostgreSQL 13 to 16 major-version upgrade on Azure Flexible Server: pre-upgrade cleanup, extension and replication-slot handling, PITR testing, and post-upgrade validation.",
          ],
        },
        {
          heading: "CI/CD, Data & Observability",
          bullets: [
            "Designed and maintained multi-repo CI/CD with GitHub Actions and Jenkins across 10+ interdependent Maven/Java services: jgitflow release automation, a build/release/hotfix branching strategy, and dependency-aware build sequencing, including the Spring Boot 4 upgrade.",
            "Automated production ACR image pipelines and Helm-based deployments.",
            "Built a custom Kafka Connect SMT that converts Debezium timestamptz fields to UTC epoch milliseconds for the Second Chance BI pipeline.",
            "Built centralized logging and monitoring (AKS to ELK, Prometheus/Grafana), including certificate-tracking dashboards and a Kubernetes Event Exporter pipeline with filtered routing to Elasticsearch, reducing troubleshooting time.",
          ],
        },
      ],
    },
    {
      role:     "DevOps Engineer",
      company:  "GeoSolutions",
      location: "Lucca, Italy",
      period:   "May 2021 – Dec. 2021",
      bullets: [
        "Developed and maintained CI/CD pipelines with Jenkins, Docker and Git to automate application delivery and deployment.",
        "Built Kibana observability dashboards and supported application monitoring with AppDynamics and Splunk to improve incident detection.",
      ],
    },
    {
      role:     "System Administrator",
      company:  "EthSwitch S.C.",
      location: "Addis Ababa, Ethiopia",
      period:   "Mar. 2018 – Oct. 2019",
      bullets: [
        "Managed Linux systems with the database and development teams to keep 24/7 uptime for the national payment switch.",
        "Wrote Bash scripts to automate and simplify system operations.",
      ],
    },
    {
      role:     "Network Administrator",
      company:  "United System Integrators (USi)",
      location: "Addis Ababa, Ethiopia",
      period:   "Mar. 2016 – Aug. 2016",
      bullets: [
        "Installed and configured LAN/WAN and internet systems for organizational infrastructure.",
      ],
    },
  ],

  education: [
    {
      degree:      "M.Sc. Computer Science (Artificial Intelligence)",
      institution: "University of Pisa, Italy",
      period:      "Sept. 2019 – Aug. 2022",
      courses: [
        "Data Mining",
        "Semantic Web",
        "Artificial Intelligence Fundamentals",
        "Mobile and Cyber-Physical Systems",
        "Intelligent Systems for Pattern Recognition",
        "Information Retrieval",
        "Smart Applications",
        "Machine Learning",
        "Human Language Technologies",
        "Computational Mathematics for Learning and Data Analysis",
        "Advanced Software Engineering",
        "Parallel and Distributed Systems: Paradigms and Models",
        "Social and Ethical Issues in Information Technology",
      ],
    },
    {
      degree:      "B.Sc. Computer Engineering",
      institution: "Addis Ababa University, Ethiopia",
      period:      "Oct. 2012 – Jul. 2017",
    },
  ],

  skills: {
    "GitOps & CI/CD":    ["ArgoCD", "GitHub Actions", "Jenkins", "GitLab", "Helm", "jgitflow"],
    "Cloud & IaC":       ["Azure (AKS, ACR, PostgreSQL Flexible Server, Front Door, Key Vault, Storage)", "AWS", "Terraform", "Ansible"],
    "Security & Policy": ["Kyverno", "Cosign/Sigstore", "Mend", "OIDC/SSO", "Keycloak", "Entra ID", "Kubernetes RBAC", "CMK", "NSG", "Private Endpoints"],
    "Containers":        ["Kubernetes", "Docker", "Helm", "cluster autoscaler", "descheduler"],
    "Observability":     ["ELK Stack", "Prometheus", "Grafana", "Kubernetes Event Exporter"],
    "Data & Streaming":  ["Kafka", "Kafka Connect", "Debezium", "PostgreSQL", "MySQL", "MongoDB"],
    "Languages":         ["Bash", "Python", "Java (Maven)", "Node.js"],
    "Ways of working":   ["Jira", "Agile/Scrum"],
  },

  certifications: [
    "Azure DevOps Engineer Nanodegree, Udacity (Jul. 2022 – Dec. 2022)",
    "Elasticsearch Essential Training",
    "Microservices Foundations",
    "Linux Automation with Bash Scripting",
    "Oracle Certified Associate: WebLogic Server 12c",
    "Oracle Certified Associate: Oracle Linux 5/6 System Administrator",
    "Oracle Certified Associate: Solaris 11 System Administrator",
  ],

  research: {
    title:       "Short-term Operation Metrics Forecasting and Anomaly Detection for Virtualized Network Functions",
    url:         "https://etd.adm.unipi.it/t/etd-09052022-171219/",
    degree:      "MSc Thesis · University of Pisa · Sept. 2021 – Jul. 2022",
    supervisors: "Davide Bacciu (University of Pisa) · Tommaso Cucinotta (Scuola Superiore Sant'Anna)",
    bullets: [
      "Designed AI-based tools for short-term forecasting, anomaly detection, and clustering of operation metrics in virtualized network function (VNF) infrastructure.",
      "Applied deep learning and statistical models on real-world datasets from telecom environments.",
      "Developed systems using Python, C/C++, Bash, and virtualization platforms.",
      "Conducted industrial research in collaboration with Vodafone and academic labs (RETIS, INRETE, PERCRO, ICT-COISP).",
    ],
    links: [
      { label: "University archive",  url: "https://etd.adm.unipi.it/t/etd-09052022-171219/" },
      { label: "RETIS project page",  url: "https://retis.santannapisa.it/~tommaso/eng/thesisprojects.html" },
    ],
  },

  projects: [
    {
      tag:    "Supply-chain security",
      title:  "Signed Container Supply Chain on AKS",
      bullets: [
        "Built an end-to-end pipeline: images are scanned with Mend, signed with Cosign using keys held in Azure Key Vault, verified, and only then pushed to the production ACR.",
        "Vulnerable images are blocked and sent back for remediation.",
        "A Kyverno admission policy in Enforce mode rejects any image that is not Cosign-signed, so only verified images run on the AKS clusters.",
      ],
    },
    {
      tag:    "GitOps",
      title:  "Migration from Pipeline-Driven Helm Releases to ArgoCD",
      bullets: [
        "Leading a five-phase roadmap to make Git the single source of truth for cluster state on AKS.",
        "Designed the RBAC model: one AppProject per environment, with least-privilege roles mirroring the existing AAD-group-based Kubernetes RBAC.",
        "Integrated SSO via OIDC with Keycloak and Azure AD (Entra ID), mapping identity-provider groups to ArgoCD roles so no local accounts or shared admin credentials are needed.",
      ],
    },
    {
      tag:    "Database modernization",
      title:  "PostgreSQL Major Version Upgrade on Azure Flexible Server",
      bullets: [
        "Led the upgrade from PostgreSQL 13 to 16 on Azure Flexible Server, including pre-upgrade cleanup, extension removal, and replication slot management.",
        "Coordinated PITR testing and validated post-upgrade health checks such as VACUUM and statistics reset.",
      ],
    },
    {
      tag:    "Data streaming",
      title:  "Custom Kafka Connect SMT for the Second Chance BI Pipeline",
      bullets: [
        "Built a custom Single Message Transform that converts Debezium timestamptz fields to UTC epoch milliseconds for downstream BI consumers.",
      ],
    },
    {
      tag:    "Observability pipeline",
      title:  "Kubernetes Event Monitoring Pipeline",
      bullets: [
        "Deployed and configured Kubernetes Event Exporter with custom routing to Elasticsearch, visualized via Kibana dashboards.",
        "Tuned log filtering and throttle settings to surface critical infrastructure events while reducing noise.",
      ],
    },
  ],

  // ── BLOG ──────────────────────────────────────────────────────────────
  // To add a post: copy the block below, paste it at the top of the array,
  // and fill in title, date (YYYY-MM-DD), url, tags, and excerpt.
  //
  // {
  //   title:   "Your post title",
  //   date:    "2025-06-01",
  //   url:     "/posts/your-post-slug/",
  //   tags:    ["Tag1", "Tag2"],
  //   excerpt: "One or two sentence summary of the post.",
  // },
  // ──────────────────────────────────────────────────────────────────────

  blog: [
    {
      title:   "Azure Services and Third-Party Integration — Service Bus, Event Grid, API Management",
      date:    "2024-03-28",
      url:     "/posts/microsoft-certified-azure-developer-associate/azure-services-and-third-party/",
      tags:    ["Azure", "Integration", "Azure Developer Associate"],
      excerpt: "When to use Service Bus, Event Grid, Event Hubs, API Management, and Logic Apps — plus patterns for integrating third-party services from Azure Functions.",
    },
    {
      title:   "Azure Container Apps — Plans and Environment Types",
      date:    "2024-03-14",
      url:     "/posts/microsoft-certified-azure-developer-associate/azure-container-apps-plans-and-environment-types/",
      tags:    ["Azure", "Kubernetes"],
      excerpt: "A breakdown of Azure Container Apps consumption and dedicated plans, and how environment types affect networking isolation.",
    },
    {
      title:   "Implement Azure Security — Managed Identities, Key Vault, and RBAC",
      date:    "2024-03-01",
      url:     "/posts/microsoft-certified-azure-developer-associate/implement-azure-security/",
      tags:    ["Azure", "Security", "Azure Developer Associate"],
      excerpt: "Study notes on Azure security: managed identities, Key Vault secrets and references, RBAC roles, and Microsoft Entra ID OAuth flows.",
    },
    {
      title:   "Develop for Azure Storage — Blobs, Queues, Tables, and Files",
      date:    "2024-02-15",
      url:     "/posts/microsoft-certified-azure-developer-associate/develop-for-azure-storage/",
      tags:    ["Azure", "Storage", "Azure Developer Associate"],
      excerpt: "Azure Storage service types, blob access tiers and lifecycle management, SAS token variants, Queue Storage, Table Storage, and Azure Files.",
    },
    {
      title:   "Azure Functions — Triggers, Bindings, and Hosting Plans",
      date:    "2024-02-01",
      url:     "/posts/microsoft-certified-azure-developer-associate/azure-functions/",
      tags:    ["Azure", "Serverless", "Azure Developer Associate"],
      excerpt: "How Azure Functions triggers and bindings work, differences between Consumption, Premium, and Dedicated hosting plans, and Durable Functions patterns.",
    },
    {
      title:   "Azure App Service — Key Concepts for the Developer Associate",
      date:    "2024-01-18",
      url:     "/posts/microsoft-certified-azure-developer-associate/azure-app-service/",
      tags:    ["Azure", "App Service", "Azure Developer Associate"],
      excerpt: "App Service plans, deployment slots and swapping, scaling, Easy Auth, VNet integration, Key Vault references, and deployment options.",
    },
  ],

  // ── BOOKS ─────────────────────────────────────────────────────────────
  // To add a book: copy the block below, paste it at the top of the array,
  // and fill in title, author, status, and notes.
  //
  // status options: "read" | "reading" | "want to read"
  //
  // {
  //   title:  "Book title",
  //   author: "Author name",
  //   status: "read",
  //   notes:  "Short takeaway or why you picked it up.",
  // },
  // ──────────────────────────────────────────────────────────────────────

  books: [
    {
      title:  "Site Reliability Engineering: How Google Runs Production Systems",
      author: "Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy",
      status: "reading",
      notes:  "Google's approach to running large-scale production systems — reliability, automation, and SLOs.",
    },
  ],

};
