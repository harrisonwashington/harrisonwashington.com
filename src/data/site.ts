/**
 * Site-wide constants. Edit contact details and links here — every page,
 * the header, and the footer read from this file.
 */
export const site = {
  name: 'Harrison Washington',
  title: 'Senior Infrastructure & Modern Workplace Engineer',
  location: 'Sacramento, California',
  url: 'https://www.harrisonwashington.com',
  description:
    'Harrison Washington is a Sacramento-based senior infrastructure and modern workplace engineer specializing in Microsoft 365, Intune, Entra ID, endpoint security, and compliance.',
  email: 'queries@washington-systems.com',
  phoneDisplay: '(916) 292-8971',
  phoneHref: 'tel:+19162928971',
  linkedin: 'https://www.linkedin.com/in/harrison-washington/',
  github: 'https://github.com/harrisonwashington',
  resumePath: '/Harrison-Washington-Resume.pdf',
  consultingName: 'Washington-Systems',
} as const;

export const nav = [
  { label: 'Experience', href: '/experience' },
  { label: 'Consulting', href: '/consulting' },
  { label: 'About', href: '/about' },
  { label: 'Learning', href: '/learning' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Headline proof points shown on the homepage. Keep wording faithful to the resume. */
export const metrics = [
  {
    value: '94%',
    label: 'reduction in manual data classification',
    detail: 'Microsoft Purview DLP/retention and PII scanning',
  },
  {
    value: '100',
    label: 'endpoints migrated to 100% Intune management',
    detail: 'Entra ID sync and Autopilot zero-touch provisioning',
  },
  {
    value: '80%',
    label: 'increase in software compliance',
    detail: 'Configuration and compliance policies replacing GPOs',
  },
  {
    value: '800+',
    label: 'employees moved to remote work',
    detail: 'CalRecycle remote-work rollout, 2020',
  },
] as const;

export const specialties = [
  {
    title: 'Modern Workplace & Endpoints',
    summary:
      'Cloud-native device management that provisions itself and stays compliant.',
    items: [
      'Microsoft 365 administration',
      'Intune configuration & compliance policies',
      'Windows Autopilot zero-touch provisioning',
      'Win32 app packaging and deployment',
      'Jamf Pro for macOS fleets',
    ],
  },
  {
    title: 'Identity & Access',
    summary:
      'One identity, governed properly, across cloud and on-premises systems.',
    items: [
      'Microsoft Entra ID and Azure IAM',
      'Active Directory to cloud identity migration',
      'Okta and SSO administration',
      'Google Workspace identity and access',
      'Secure remote access (VPN, MFA)',
    ],
  },
  {
    title: 'Security & Compliance',
    summary:
      'Endpoint protection and data governance for regulated environments.',
    items: [
      'Microsoft Purview DLP, retention, and PII scanning',
      'CrowdStrike Falcon endpoint protection',
      'Fortinet FortiGate / FortiAnalyzer',
      'Vulnerability assessment (Nmap, Wireshark)',
      'SOC 2, ISO 27001, and HIPAA environments',
    ],
  },
  {
    title: 'Infrastructure & Field Operations',
    summary:
      'Networks and operations that keep working far from the data center.',
    items: [
      'Windows Server and Linux administration',
      'Cisco Meraki, Ubiquiti, and pfSense networks',
      'Starlink remote connectivity',
      'Microsoft Teams live events and briefings',
      'PowerShell and Ansible automation',
    ],
  },
] as const;

export const impactStories = [
  {
    kicker: 'Modern workplace migration',
    title: 'From domain-joined to 100% Intune-managed',
    body: 'Led a 100-endpoint migration from on-premises Active Directory to fully Intune-managed devices: Entra ID sync, Autopilot zero-touch provisioning, configuration and compliance policies replacing group policy, and Win32 app packaging — with an 80% increase in software compliance.',
    tags: ['Intune', 'Entra ID', 'Autopilot', 'Microsoft 365'],
  },
  {
    kicker: 'Data protection',
    title: '94% less manual data classification',
    body: 'Built automated PII scanning and classification with Microsoft Purview DLP and retention policies, cutting manual data classification by 94% and giving compliance teams a defensible, repeatable process instead of spreadsheet reviews.',
    tags: ['Purview', 'DLP', 'PII scanning', 'Compliance'],
  },
  {
    kicker: 'Field operations',
    title: 'IT for wildland fire incident teams',
    body: 'Seasonal fire-season deployments with Initial Action Services: Starlink satellite connectivity in forested areas, PA and OBS livestreaming for briefings, and end-to-end Microsoft Teams live events for incident management teams that cannot afford a dropped connection.',
    tags: ['Starlink', 'Teams live events', 'OBS', 'Incident operations'],
  },
  {
    kicker: 'Security operations',
    title: 'Firewall and endpoint security at WECA',
    body: 'Managed Fortinet FortiGate firewalls with FortiAnalyzer monitoring, ran vulnerability assessments and patch cycles, and operated CrowdStrike Falcon across Windows PCs and servers — including triage, containment, and recovery during security incidents.',
    tags: ['FortiGate', 'CrowdStrike Falcon', 'Incident response'],
  },
] as const;
