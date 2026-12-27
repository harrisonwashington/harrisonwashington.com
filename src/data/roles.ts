/**
 * Work history, newest first. Bullets are condensed and outcome-led.
 *
 * VERIFY BEFORE DEPLOY: Agency on Aging and Initial Action Services
 * titles/dates differed between the older resume and LinkedIn. The values
 * below match the versions synced to LinkedIn on 2026-12-22.
 */
export interface Role {
  title: string;
  org: string;
  dates: string;
  location?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Show in the condensed homepage timeline. */
  featured?: boolean;
}

export const roles: Role[] = [
  {
    title: 'Lead Infrastructure Engineer',
    org: 'Agency on Aging Area 4',
    dates: 'Apr 2025 – Mar 2026',
    summary:
      'Infrastructure and modern workplace engineering for a Sacramento-area aging-services organization.',
    highlights: [
      'Microsoft 365, Entra ID, and Intune administration for staff endpoints',
      'Microsoft Purview data protection: DLP, retention, and PII classification',
      'Endpoint security, identity, and compliance in a HIPAA-adjacent environment',
    ],
    tags: ['Microsoft 365', 'Intune', 'Entra ID', 'Purview'],
    featured: true,
  },
  {
    title: 'Information Technology Team Lead',
    org: 'Initial Action Services (IAS)',
    dates: 'Aug 2023 – Present',
    location: 'Seasonal fire-season deployments',
    summary:
      'Field IT and media operations for wildland fire incident management teams. Also served as Audio Visual Engineer, Aug 2023 – Oct 2024.',
    highlights: [
      'Deployed Starlink satellite systems for reliable connectivity in forested, remote areas',
      'Produced Microsoft Teams live events and daily briefings for incident management teams',
      'Integrated PA systems with OBS livestreaming for in-person and online audiences',
      'Led IT infrastructure upgrades supporting media production under field conditions',
    ],
    tags: ['Starlink', 'Teams live events', 'OBS', 'Field IT'],
    featured: true,
  },
  {
    title: 'Infrastructure Engineer',
    org: 'Western Electrical Contractors Association (WECA)',
    dates: 'Nov 2024 – Apr 2025',
    location: 'Rancho Cordova, CA',
    summary:
      'Network and endpoint security engineering, including a company-wide PII data scanning and remediation initiative.',
    highlights: [
      'Managed Fortinet FortiGate firewalls and FortiAnalyzer monitoring, patching, and rule optimization',
      'Operated CrowdStrike Falcon across Windows PC and server fleets, including incident triage and recovery',
      'Automated Windows Server patching with NinjaOne and Intune; PowerShell automation for routine operations',
      'Led PII scanning and remediation to reduce data risk and support compliance',
    ],
    tags: ['FortiGate', 'CrowdStrike', 'Intune', 'PowerShell'],
    featured: true,
  },
  {
    title: 'Senior Technical Consultant & Owner',
    org: 'Washington-Systems',
    dates: 'Jan 2022 – Present',
    location: 'Sacramento, CA',
    summary:
      'Independent consulting practice for small and mid-sized organizations: Microsoft and Google cloud administration, network design, and security hardening.',
    highlights: [
      'Cisco Meraki and Ubiquiti WAN/LAN design, build, and implementation; pfSense firewalls',
      'Azure and Google Cloud IAM, DNS, and networking for client applications and websites',
      'CIS Benchmark hardening for Windows, macOS, Debian, and CentOS',
      'Linux and Windows server installation, patching, and lifecycle management',
    ],
    tags: ['Consulting', 'Meraki', 'Azure', 'Google Workspace'],
    featured: true,
  },
  {
    title: 'IT Consultant (Contract)',
    org: 'Robert Half',
    dates: 'Sep 2023 – Mar 2024',
    summary: 'Contract IT consulting for client organizations.',
    highlights: [
      'Diagnosed and resolved complex network connectivity issues',
      'Deployed and secured desktop systems to client security standards',
      'Maintained network and system documentation for client environments',
    ],
    tags: ['Networking', 'Endpoint deployment', 'Documentation'],
  },
  {
    title: 'IT Consultant',
    org: 'Voxel',
    dates: 'Jan 2023 – Apr 2023',
    location: 'San Francisco, CA · via Washington-Systems LLC',
    summary:
      'Systems engineering for a data-center and SaaS environment operating under SOC 2 and ISO 27001.',
    highlights: [
      'Automated Ubuntu Server deployment with Canonical MAAS and Ansible playbooks',
      'Administered SSO, SaaS, Google Workspace, and macOS MDM/procurement',
      'Implemented IT controls supporting SOC 2 and ISO 27001 compliance',
      'Built help desk systems and technical documentation, improving resolution times',
    ],
    tags: ['MAAS', 'Ansible', 'SOC 2', 'ISO 27001'],
  },
  {
    title: 'Information Technology Support Engineer',
    org: 'Fivetran',
    dates: 'Aug 2021 – Apr 2022',
    location: 'Oakland, CA',
    summary:
      'SaaS, identity, and endpoint administration in a fast-growing technology company.',
    highlights: [
      'Administered Google Workspace, GCP, Okta, Jamf Pro, Azure, and AWS IAM',
      'Automated macOS deployment with Jamf Pro — 30% faster provisioning',
      'Managed Cisco Meraki and Ubiquiti network infrastructure and IT asset inventory',
    ],
    tags: ['Jamf Pro', 'Okta', 'Google Workspace', 'Meraki'],
  },
  {
    title: 'Information Technology Support Specialist',
    org: 'Vode Lighting LLC',
    dates: 'Aug 2020 – Aug 2021',
    location: 'Sonoma, CA',
    summary:
      'Sole-specialist IT support across network, server, and endpoint environments.',
    highlights: [
      'Managed Ubiquiti UniFi networks and SonicWALL firewall/VPN',
      'Administered Microsoft 365, Active Directory, and Windows Server via PowerShell',
      'Ran Hyper-V and VMware ESXi virtualization; vulnerability scanning with Nmap and Security Onion',
    ],
    tags: ['Microsoft 365', 'Active Directory', 'VMware', 'UniFi'],
  },
  {
    title: 'Technology Help Desk Technician',
    org: 'CalRecycle',
    dates: 'Dec 2019 – Mar 2020',
    location: 'Sacramento, CA',
    summary:
      'State agency IT support during the rapid shift to remote work.',
    highlights: [
      'Helped prepare 800+ employees for remote work during the 2019–2020 pandemic transition',
      'Active Directory account management and Windows configuration via PowerShell',
      'Supported Citrix virtualization, web conferencing, and office applications',
    ],
    tags: ['Active Directory', 'PowerShell', 'Citrix', 'State government'],
  },
];

export const education = {
  degree: 'A.S., Information Systems Security / Network Management',
};
