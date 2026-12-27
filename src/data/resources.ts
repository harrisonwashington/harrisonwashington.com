/**
 * Curated learning resources carried over from the previous site.
 *
 * URLs were extracted verbatim from the live /learning page on 2026-12-26.
 * Each entry is a one-line edit — add, remove, or re-curate freely.
 */
export interface Resource {
  name: string;
  url: string;
  description: string;
}

export interface ResourceGroup {
  title: string;
  intro: string;
  resources: Resource[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    title: 'Communities',
    intro: 'Practitioner forums where real environments get discussed in the open.',
    resources: [
      {
        name: 'r/sysadmin',
        url: 'https://www.reddit.com/r/sysadmin/',
        description: 'Systems administration war stories, tooling, and career discussion.',
      },
      {
        name: 'r/cybersecurity',
        url: 'https://www.reddit.com/r/cybersecurity/',
        description: 'Security news, research, and practitioner discussion.',
      },
      {
        name: 'r/homelab',
        url: 'https://www.reddit.com/r/homelab/',
        description: 'Home lab builds, rack photos, and self-hosting ideas.',
      },
      {
        name: 'r/HomeServer',
        url: 'https://www.reddit.com/r/HomeServer/',
        description: 'Home server hardware and software for self-hosters.',
      },
      {
        name: 'r/linux',
        url: 'https://www.reddit.com/r/linux/',
        description: 'Linux news, releases, and community discussion.',
      },
      {
        name: 'r/linuxadmin',
        url: 'https://www.reddit.com/r/linuxadmin/',
        description: 'Linux system administration in production environments.',
      },
    ],
  },
  {
    title: 'Security',
    intro: 'Threat research, breach reporting, and hands-on security education.',
    resources: [
      {
        name: 'BleepingComputer',
        url: 'https://www.bleepingcomputer.com/',
        description: 'Malware, ransomware, and vulnerability reporting with technical depth.',
      },
      {
        name: 'Null Byte',
        url: 'https://null-byte.wonderhowto.com/',
        description: 'Practical hacking and security tutorials, from basics to advanced.',
      },
      {
        name: 'Null Byte on YouTube',
        url: 'https://www.youtube.com/@nullbyte',
        description: 'Video walkthroughs of security tools and techniques.',
      },
      {
        name: 'HackerSploit on YouTube',
        url: 'https://www.youtube.com/@Hackersploit',
        description: 'Penetration testing and Linux security tutorials.',
      },
      {
        name: 'How They Got Hacked on YouTube',
        url: 'https://www.youtube.com/@HowTheyGotHacked',
        description: 'Real breach case studies and what defenders can learn from them.',
      },
    ],
  },
  {
    title: 'Linux & Infrastructure',
    intro: 'Channels for keeping Linux, networking, and self-hosting skills sharp.',
    resources: [
      {
        name: 'LearnLinuxTV on YouTube',
        url: 'https://www.youtube.com/@LearnLinuxTV',
        description: 'Structured Linux administration courses and tutorials.',
      },
      {
        name: 'Lawrence Systems on YouTube',
        url: 'https://www.youtube.com/@LawrenceSystems',
        description: 'Networking, pfSense, and IT business practice from a working MSP.',
      },
    ],
  },
  {
    title: 'Podcasts',
    intro: 'The rotation for commutes, walks, and lab time.',
    resources: [
      {
        name: 'Security Now',
        url: 'https://twit.tv/shows/security-now',
        description: 'Steve Gibson and Leo Laporte on security news and deep technical topics.',
      },
      {
        name: 'Linux Unplugged',
        url: 'https://linuxunplugged.com/',
        description: 'Linux news and discussion from the Jupiter Broadcasting crew.',
      },
      {
        name: 'Linux Action News',
        url: 'https://linuxactionnews.com/',
        description: 'A weekly digest of Linux and open source headlines.',
      },
      {
        name: 'Linux Action Headlines',
        url: 'https://www.jupiterbroadcasting.com/show/headlines/',
        description: 'Short-form Linux and open source news updates.',
      },
      {
        name: 'Choose Linux',
        url: 'https://chooselinux.show/',
        description: 'Practical guidance for switching to and living on Linux.',
      },
      {
        name: 'Linux For Everyone',
        url: 'https://www.linux4everyone.com/',
        description: 'Accessible Linux coverage for new and returning users.',
      },
      {
        name: 'Ubuntu Podcast',
        url: 'https://ubuntupodcast.org/',
        description: 'News and community coverage from the Ubuntu world.',
      },
      {
        name: 'Windows Central Podcast',
        url: 'https://www.windowscentral.com/podcast',
        description: 'Microsoft, Windows, and Surface coverage.',
      },
      {
        name: 'AWS TechChat',
        url: 'https://aws.amazon.com/podcasts/aws-techchat/',
        description: 'Amazon Web Services architecture and service deep dives.',
      },
      {
        name: 'Hackable?',
        url: 'https://hackablepodcast.com/',
        description: 'Everyday technology put to the test by security researchers.',
      },
      {
        name: 'Breach',
        url: 'https://www.carbonite.com/podcast/breach',
        description: 'Stories behind major data breaches and their fallout.',
      },
      {
        name: 'Code Red',
        url: 'https://www.coderedpodcast.org/',
        description: 'Cybersecurity incidents and the people who respond to them.',
      },
      {
        name: 'Cyber',
        url: 'https://podcasts.apple.com/us/podcast/cyber/id1441708044',
        description: 'VICE Motherboard reporting on hacking and internet culture.',
      },
      {
        name: 'Hacked',
        url: 'https://www.hackedpodcast.com/',
        description: 'True stories from the world of hacking and cybercrime.',
      },
    ],
  },
];
