// ============================================================
//  SITE CONTENT — edit this file to update your website
// ============================================================
//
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
    "Senior DevOps and Platform Engineer with 5+ years of experience designing, automating and operating production cloud infrastructure on Microsoft Azure and Kubernetes (AKS) for regulated, business-critical lottery platforms. Leading a **multi-site, multi-cluster GitOps migration with ArgoCD**, and built an end-to-end **container supply-chain security** chain in which only signed images can run in production. Experienced in Terraform, CI/CD with GitHub Actions and Jenkins, Kubernetes security, cloud networking, observability and production reliability.",
    "MSc in Computer Science (Artificial Intelligence) from the University of Pisa. Thesis on short-term forecasting and anomaly detection for virtualized network functions, developed in collaboration with Vodafone.",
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
            "**Leading the migration from pipeline-driven Helm releases to GitOps with ArgoCD** across multiple sites, clusters and environments, covering **17 infrastructure apps per cluster and 47 application services per environment**, with Git as the single source of truth for cluster state.",
            "**Built a dedicated DevOps management cluster** hosting four isolated ArgoCD instances (devops, dev, CAT, prod), each with its own namespace and Helm release, deploying to the environment clusters and keeping production deployments isolated from non-production.",
            "**Designed the ArgoCD RBAC model**: one AppProject per environment, with least-privilege roles aligned to the existing group-based Kubernetes RBAC, so access is consistent and auditable from cluster to UI.",
            "**Integrated ArgoCD SSO with Keycloak** (OIDC, backed by LDAP), mapping directory groups to ArgoCD roles, with local accounts kept only for break-glass emergency access. Also prototyped Azure AD (Entra ID) OIDC integration.",
          ],
        },
        {
          heading: "Supply-Chain Security & Cloud Security",
          bullets: [
            "**Built an end-to-end container supply-chain pipeline**: images are scanned with Mend, signed with Cosign using keys held in Azure Key Vault, verified, and only then pushed to the production ACR. Vulnerable images are blocked and sent back for remediation.",
            "**Enforced image provenance with Kyverno**: an admission policy in Enforce mode rejects any image that is not Cosign-signed, so only verified images can run on the AKS clusters.",
            "Introduced Customer Managed Keys (CMK) for AKS disks, PostgreSQL and Storage Accounts, automating key creation, permissions and rotation policies with Terraform and Azure CLI to meet encryption and compliance requirements.",
            "Managed the secrets lifecycle (rotation, Key Vault integration, sync tuning), including automated certificate rotation and OAuth/Grafana credential rotation.",
          ],
        },
        {
          heading: "Cloud Networking",
          bullets: [
            "**Set up the Azure Virtual WAN hub (vHub)** that connects the platform's AKS and supporting VNets through a central hub-and-spoke network.",
            "**Configured private and public DNS**: Azure Private DNS zones for Private Endpoints and internal services, resolved across the hub network, and public DNS for endpoints exposed through Front Door.",
            "Secured the network with NSGs across AKS, databases and Jenkins, private Key Vaults behind Private Endpoints, DDoS protection, and TLS through Front Door.",
          ],
        },
        {
          heading: "Infrastructure, Reliability & Cost",
          bullets: [
            "Designed and deployed Azure infrastructure (AKS, PostgreSQL, Front Door, Key Vault, Storage) with Terraform, including full production environments and multi-storage-account setups with Blob/File CSI drivers.",
            "Tuned the AKS cluster autoscaler and added alerting for scaling limits, **cutting over-provisioned node costs by ~20%**.",
            "Improved Kubernetes reliability by adding liveness/readiness probes, fixing Zookeeper health checks, and enforcing pod distribution with anti-affinity rules and the descheduler.",
            "Led the PostgreSQL 13 to 16 major-version upgrade on Azure Flexible Server: pre-upgrade cleanup, extension and replication-slot handling, PITR testing, and post-upgrade validation.",
          ],
        },
        {
          heading: "CI/CD, Data & Observability",
          bullets: [
            "Designed and maintained multi-repo CI/CD with GitHub Actions and Jenkins across 10+ interdependent Maven/Java services: jgitflow release automation, a build/release/hotfix branching strategy, dependency-aware build sequencing and automated production ACR image pipelines. Led the Spring Boot 4 upgrade across these services.",
            "Built a custom Kafka Connect SMT converting Debezium timestamptz fields to UTC epoch millis for the Second Chance BI pipeline.",
            "Built centralized logging and monitoring (AKS to ELK, Prometheus/Grafana), with certificate-tracking dashboards and a filtered Kubernetes Event Exporter pipeline, reducing troubleshooting time.",
          ],
        },
      ],
    },
    {
      role:     "DevOps Engineer",
      company:  "GeoSolutions",
      location: "Lucca, Italy",
      period:   "May 2021 – Dec. 2021",
      summary:  "Open-source geospatial software company (GeoServer, GeoNode, MapStore)",
      bullets: [
        "Built and maintained Jenkins CI/CD pipelines (Jenkinsfile build, test and deploy stages) with Docker and Git, managing continuous delivery for customer projects alongside the development team.",
        "Containerized applications and supported GeoServer/GeoNode deployments to customer Linux environments, including provisioning and troubleshooting failed deployments.",
        "Managed backups of VirtualBox virtual machines to Dropbox.",
        "Built Kibana observability dashboards and supported application monitoring with AppDynamics and Splunk to improve incident detection.",
      ],
    },
    {
      role:     "System Administrator",
      company:  "EthSwitch S.C.",
      location: "Addis Ababa, Ethiopia",
      period:   "Mar. 2018 – Oct. 2019",
      summary:  "Ethiopia's national payment switch, connecting the country's banks for ATM, POS and mobile transactions",
      bullets: [
        "Operated Linux production servers for the national payment switch, a 24/7 platform, handling monitoring, incidents and on-call support with the database and development teams.",
        "Handled patching, user and access management, and backups. Administered Oracle WebLogic and supported Oracle and PostgreSQL servers with the DBA team.",
        "Wrote Bash scripts to automate routine tasks and reduce manual work on production systems.",
      ],
    },
    {
      role:     "Network Administrator",
      company:  "United System Integrators (USi)",
      location: "Addis Ababa, Ethiopia",
      period:   "Mar. 2016 – Aug. 2016",
      summary:  "IT system integrator delivering network and infrastructure solutions in Ethiopia",
      bullets: [
        "Installed and configured client networks: Cisco routers, switches and firewalls, VLANs, IP addressing, Wi-Fi and structured cabling, plus connectivity troubleshooting and end-user support.",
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
    "Security & Policy": ["Kyverno", "Cosign/Sigstore", "Mend", "OIDC/SSO", "Keycloak", "Entra ID", "Kubernetes RBAC", "Key Vault", "CMK"],
    "Networking":        ["Azure Virtual WAN (vHub)", "hub-and-spoke", "Private & Public DNS", "Private Endpoints", "NSG", "Front Door", "NGINX Ingress", "HTTP/TCP/UDP"],
    "Containers":        ["Kubernetes", "Docker", "Helm", "cluster autoscaler", "descheduler"],
    "Observability":     ["ELK Stack", "Prometheus", "Grafana", "Kubernetes Event Exporter"],
    "Data & Streaming":  ["Kafka", "Kafka Connect", "Debezium", "PostgreSQL", "MySQL", "MongoDB"],
    "Languages":         ["Python", "Bash", "Java (Maven)", "Node.js"],
    "Ways of working":   ["Jira", "Agile/Scrum"],
  },

  // What I'm learning now. **bold** works here too.
  focus: [
    "**Kubernetes-native LLM inference**: learning llm-d (CNCF Sandbox) and vLLM, combining production AKS platform experience with my AI background, with the aim of contributing to llm-d.",
  ],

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
