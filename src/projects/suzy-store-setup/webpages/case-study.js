import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/suzy-store-setup/images';
const suzyPosImage = `${imageDirectory}/suzy-pos-setup.jpg`;

export const suzyStoreSetup = {
  id: 'suzy-store-setup-lime-ridge-mall',
  title: 'Suzy Store Setup at Lime Ridge Mall, Hamilton',
  category: 'Field service · Retail technology',
  storyType: 'field-service',
  company: 'Dynamic Infotech · Canada',
  collaboration: 'On-site setup with Store Tech Support and Level 2',
  summary: 'During a two-day visit, I set up three checkout registers, resolved an extender connection issue with Level 2 and installed network equipment, a digital CCTV camera and the counter.',
  role: fieldRole,
  tools: ['POS setup', 'Network registration', 'Extender troubleshooting', 'Rack installation'],
  image: suzyPosImage,
  imageAlt: 'Checkout registers and peripherals on the Suzy store counter',
  accent: '#EAF6FD',
  featured: false,
  richCaseStudy: {
    workflowCover: {
      title: 'Project overview',
      steps: [
        { action: 'Checkout', detail: 'Prepared the registers for use on the store network.' },
        { action: 'Connectivity', detail: 'Set up the network equipment that supported the store’s devices.' },
        { action: 'Store equipment', detail: 'Worked across the sales floor and back office.' },
      ],
    },
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client', value: 'Suzy' },
      { label: 'Site', value: 'Lime Ridge Mall, Hamilton' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Worked with', value: 'Store Tech Support and Level 2 support' },
    ],
    workPhotos: [
      {
        image: `${imageDirectory}/suzy-pos-and-extender.webp`,
        title: 'POS registers and network extender',
        alt: 'Suzy checkout registers and a technician checking the network extender',
      },
      {
        image: `${imageDirectory}/suzy-rack-setup.jpg`,
        title: 'Server rack and music amplifier',
        alt: 'Technician working at a wall-mounted network rack beside a shelf with a music amplifier',
        caption: 'Illustration of the rack and music amplifier installation.',
      },
      {
        image: `${imageDirectory}/suzy-router-installation.webp`,
        title: 'Router installation',
        alt: 'Technician working near a ceiling-mounted unit',
      },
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
    productDetails: {
      areas: [
        { title: 'Checkout setup', body: 'I set up all three POS registers and worked with Store Tech Support to register each one on the store network.' },
        { title: 'Network equipment and store audio', body: 'I installed the switch, router, UPS battery backup, Cloudcover and Grandstream equipment in the server rack. I set up the music amplifier on the shelf.' },
        { title: 'Workstation and telephones', body: 'I set up the computer and printer in the manager’s office and set up the store telephones.' },
        { title: 'CCTV and counter', body: 'I installed the digital CCTV camera and the counter as part of the store setup.' },
      ],
    },
    challenges: [
      {
        title: 'The network extender had no signal',
        response: 'When the extender failed to connect during installation, I worked on site with remote Level 2 support to troubleshoot it.',
      },
    ],
    outcome: {
      body: 'All three registers were connected to the store network, the extender was back online, and the installation was complete by the end of the visit.',
    },
  },
};
