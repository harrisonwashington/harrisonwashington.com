/**
 * Washington-Systems consulting services.
 * Every service below maps to work Harrison has actually done — no pricing,
 * no invented clients or testimonials. Edit freely; pages render from here.
 */
export const services = [
  {
    title: 'Microsoft 365 & Intune modernization',
    summary:
      'Move endpoints from domain-joined and hand-built to cloud-managed and self-provisioning.',
    items: [
      'Intune enrollment, configuration, and compliance policies',
      'Windows Autopilot zero-touch deployment',
      'Active Directory to Entra ID identity migration',
      'Win32 application packaging and rollout',
    ],
  },
  {
    title: 'Endpoint security & data compliance',
    summary:
      'Know where your sensitive data lives, and prove your devices are protected.',
    items: [
      'Microsoft Purview DLP, retention, and PII scanning',
      'Endpoint protection deployment and policy tuning',
      'CIS Benchmark hardening for Windows, macOS, and Linux',
      'Patch management that actually stays current',
    ],
  },
  {
    title: 'Network & firewall design',
    summary:
      'Right-sized networks for offices, warehouses, and multi-site organizations.',
    items: [
      'Cisco Meraki and Ubiquiti LAN/WAN design and build',
      'pfSense and Fortinet firewall configuration',
      'Secure remote access for staff and vendors',
      'DNS design for cloud applications and websites',
    ],
  },
  {
    title: 'Field & remote operations',
    summary:
      'Connectivity and communications where infrastructure is thin or absent.',
    items: [
      'Starlink deployment for remote and temporary sites',
      'Microsoft Teams live events and briefings, produced end to end',
      'PA and livestreaming integration for hybrid audiences',
      'Seasonal and incident-response IT support',
    ],
  },
  {
    title: 'Automation & systems administration',
    summary:
      'Script the repeatable work so your team can do the interesting work.',
    items: [
      'PowerShell automation for Windows and Microsoft 365',
      'Ansible playbooks and automated Linux provisioning',
      'Windows Server and Linux lifecycle management',
      'Documentation your next hire will thank you for',
    ],
  },
  {
    title: 'SaaS & Apple fleet administration',
    summary:
      'Tidy identity, access, and devices across your cloud toolset.',
    items: [
      'Google Workspace and Microsoft 365 administration',
      'Okta and SSO rollout and cleanup',
      'Jamf Pro macOS deployment and management',
      'SaaS procurement, access reviews, and offboarding',
    ],
  },
] as const;

export const processSteps = [
  {
    title: 'Assess',
    body: 'A short, honest look at your current environment — what is working, what is risky, and what is worth fixing first.',
  },
  {
    title: 'Design',
    body: 'A practical plan sized to your organization and budget, using tools you already own where possible.',
  },
  {
    title: 'Implement',
    body: 'Hands-on build and rollout, staged so your team keeps working while things change underneath.',
  },
  {
    title: 'Document & hand over',
    body: 'Runbooks, diagrams, and admin notes so the system stays maintainable after the project ends.',
  },
] as const;
