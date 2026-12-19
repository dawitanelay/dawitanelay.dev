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
    "Senior DevOps and Cloud Engineer with 5+ years of experience, specializing in Azure Kubernetes (AKS) platform engineering for regulated, production lottery platforms. Leading the move to GitOps with ArgoCD, including RBAC design and OIDC SSO (Keycloak, Entra ID). Built an end-to-end container supply-chain security chain (Mend scanning, Cosign signing, Kyverno admission enforcement). Strong in Terraform, multi-repo CI/CD with GitHub Actions and Jenkins, cloud security (NSG, CMK, Private Endpoints, Key Vault), ELK/Prometheus observability, and cost optimization.",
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
      summary:  "Open-source geospatial software company (GeoServer, GeoNode, MapStore)",
      bullets: [
        "Developed and maintained CI/CD pipelines with Jenkins, Docker and Git, writing Jenkinsfile pipelines with build, test and deploy stages to automate application delivery.",
        "Managed continuous delivery for customer projects, working with the development team to improve the delivery process and the robustness of deployments.",
        "Containerized applications with Docker, maintaining Dockerfiles and images for build and deployment.",
        "Supported deployments of the GeoServer and GeoNode stack for customer environments.",
        "Provisioned and configured Linux environments and troubleshot failed deployments.",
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
        "Installed, configured and maintained Linux systems, working with the database and development teams to keep 24/7 uptime for the national payment switch.",
        "Monitored servers and services, handling incidents and on-call support for the 24/7 platform.",
        "Performed patching, user and access management, and backups for production servers.",
        "Supported Oracle and PostgreSQL database servers together with the DBA team.",
        "Administered Oracle WebLogic application servers.",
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
        "Installed and configured LAN/WAN and internet systems for organizational infrastructure.",
        "Configured Cisco routers and switches, and firewalls for client networks.",
        "Set up VLANs, IP addressing and Wi-Fi access points for client sites.",
        "Carried out structured cabling and network installations at customer offices.",
        "Troubleshot connectivity issues and provided end-user network support.",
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
