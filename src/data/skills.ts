/** Skills grouped the way hiring managers and clients actually scan them. */
export const skillGroups = [
  {
    title: 'Modern Workplace',
    skills: [
      'Microsoft 365',
      'Intune',
      'Windows Autopilot',
      'Win32 app packaging',
      'Exchange Online',
      'SharePoint / OneDrive',
      'Microsoft Teams',
      'Jamf Pro',
    ],
  },
  {
    title: 'Identity',
    skills: [
      'Microsoft Entra ID',
      'Azure IAM',
      'Active Directory',
      'Okta',
      'SSO / SAML',
      'Google Workspace admin',
      'MFA and conditional access',
    ],
  },
  {
    title: 'Security & Compliance',
    skills: [
      'Microsoft Purview DLP & retention',
      'PII scanning and classification',
      'CrowdStrike Falcon',
      'Fortinet FortiGate / FortiAnalyzer',
      'Vulnerability assessment',
      'CIS Benchmarks',
      'SOC 2 / ISO 27001 / HIPAA environments',
    ],
  },
  {
    title: 'Networking',
    skills: [
      'Cisco Meraki',
      'Ubiquiti UniFi',
      'pfSense',
      'SonicWALL',
      'DNS / DHCP / TCP-IP',
      'IPSec and client VPN',
      'Starlink',
      'Wireshark / Nmap',
    ],
  },
  {
    title: 'Systems & Automation',
    skills: [
      'Windows Server 2019–2022',
      'Linux (Debian, Ubuntu, Fedora, CentOS)',
      'PowerShell',
      'Ansible',
      'Canonical MAAS',
      'Hyper-V / VMware ESXi',
      'NinjaOne',
      'SSH and CLI administration',
    ],
  },
  {
    title: 'SaaS & Operations',
    skills: [
      'Google Cloud Platform',
      'AWS IAM',
      'SaaS administration and procurement',
      'Help desk systems and documentation',
      'OBS livestreaming',
      'Teams live events',
      'IT asset management',
    ],
  },
] as const;
