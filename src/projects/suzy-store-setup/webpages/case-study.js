import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/suzy-store-setup/images';
const suzyPosImage = `${imageDirectory}/suzy-pos-setup.jpg`;

export const suzyStoreSetup = {
  id: 'suzy-store-setup-lime-ridge-mall',
  title: 'Suzy Store Setup at Lime Ridge Mall',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site setup with Store Tech Support and Level 2',
  summary: 'During a two-day visit, I set up three checkout registers, resolved an extender connection issue with Level 2 and installed network equipment, a digital CCTV camera and the counter.',
  role: fieldRole,
  tools: ['POS setup', 'Network registration', 'Extender troubleshooting', 'Rack installation'],
  image: suzyPosImage,
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'Checkout, network, and back-office setup',
      steps: [
        { action: 'Checkout setup', detail: 'I set up three POS registers and worked with Store Tech Support to register them on the network.' },
        { action: 'Connectivity troubleshooting', detail: 'I worked with Level 2 to resolve a connection issue with the extender.' },
        { action: 'Store equipment', detail: 'I installed the rack equipment, a digital CCTV camera and the counter. I also set up the office workstation, printer, phones and music amplifier.' },
      ],
    },
    lead: 'I handled the on-site setup at Suzy’s Lime Ridge Mall store during a two-day visit. The work included all three point-of-sale (POS) registers, the network rack, the manager’s office equipment, a digital CCTV camera and the counter. I worked with Store Tech Support to register the POS devices on the store network and with Level 2 to resolve a connection issue with the extender.',
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client', value: 'Suzy' },
      { label: 'Site', value: 'Lime Ridge Mall' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Scope', value: 'Checkout, network rack, office equipment, telephones, store audio, CCTV and counter' },
      { label: 'Worked with', value: 'Store Tech Support and Level 2 support' },
    ],
    context: {
      heading: 'The store’s checkout and back-office equipment needed setup',
      body: 'The store needed its checkout, network and back-office equipment set up, along with a digital CCTV camera and the counter. During setup, the network extender had no signal and could not connect.',
    },
    sectionTitles: {
      process: 'How I set up the store',
      challenges: 'Resolving the extender connection issue',
    },
    sectionLabels: { process: 'Field workflow', challenges: 'Troubleshooting' },
    navigationLabels: { process: 'Field workflow', challenges: 'Troubleshooting' },
    processNote: 'Select a step to see the work and its photos.',
    process: [
      {
        stage: 'POS setup and registration',
        label: 'POS setup',
        activity: 'I set up all three POS registers and worked with Store Tech Support to register each one on the store network.',
        output: 'Three POS registers set up and registered on the network.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-pos-registers.webp`,
            title: 'POS registers',
            alt: 'Two POS registers with keyboards and receipt printers at the Suzy checkout counter',
          },
        ],
      },
      {
        stage: 'Extender troubleshooting',
        label: 'Extender',
        activity: 'The extender had no signal and could not connect. I worked with Level 2 to troubleshoot the issue and get it connected.',
        output: 'The extender connection issue was resolved.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-extender-troubleshooting.webp`,
            title: 'Extender connection check',
            alt: 'Technician checking the network extender at the Suzy checkout counter',
          },
        ],
      },
      {
        stage: 'Network rack and music amplifier',
        label: 'Network rack',
        activity: 'I installed the switch, router, UPS battery backup, Cloudcover, and Grandstream equipment in the server rack. I set up the music amplifier on the shelf.',
        output: 'Network and backup power equipment installed, with the music amplifier set up.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-rack-setup.jpg`,
            title: 'Server rack and music amplifier',
            alt: 'Technician working at a wall-mounted network rack beside a shelf with a music amplifier',
            caption: 'Illustration of the rack installation and the music amplifier on the shelf.',
          },
          {
            image: `${imageDirectory}/suzy-router-installation.webp`,
            title: 'Router installation',
            alt: 'Technician working near a ceiling-mounted unit',
          },
        ],
      },
      {
        stage: 'Manager’s workstation and telephones',
        label: 'Workstation',
        activity: 'I set up the computer and printer in the manager’s office and set up the store telephones.',
        output: 'Manager’s workstation, printer, and store telephones set up.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-manager-workstation.jpg`,
            title: 'Manager’s workstation',
            alt: 'Laptop and office printer on a table',
          },
          {
            image: `${imageDirectory}/suzy-telephones.jpg`,
            title: 'Store telephones',
            alt: 'Cordless desk phones in charging bases next to a power adapter',
          },
        ],
      },
      {
        stage: 'CCTV camera and counter installation',
        label: 'CCTV camera',
        activity: 'I installed the digital CCTV camera and the counter as part of the store setup.',
        output: 'Digital CCTV camera and counter installed.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-cctv-camera-installation.webp`,
            title: 'Digital CCTV camera installation',
            alt: 'A dome CCTV camera mounted on the ceiling',
          },
          {
            image: `${imageDirectory}/suzy-counter-installation.webp`,
            title: 'Installed counter',
            alt: 'Installed counter unit beside a wall outlet',
          },
        ],
      },
    ],
    challenges: [
      {
        title: 'The extender had no signal',
        detail: 'The extender was unable to connect during the installation.',
        response: 'I brought in Level 2 support, and we worked together to resolve the connection issue.',
      },
    ],
    outcome: {
      heading: 'Checkout and store equipment setup completed',
      body: 'I set up all three POS registers and worked with Store Tech Support to register them on the store network. Level 2 and I resolved the extender issue. I also finished the rack, office, telephone and music equipment setup and installed the digital CCTV camera and counter.',
    },
  },
};
