import { fieldRole } from '../../dynamic-infotech/defaults.js';

const imageDirectory = '/projects/suzy-store-setup/images';
const suzyPosImage = `${imageDirectory}/suzy-pos-and-extender.webp`;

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
    context: {
      body: 'During a two-day visit, I set up checkout, network, and back-office equipment. I worked with Store Tech Support to register three checkout registers and with remote Level 2 to resolve an extender connection issue.',
    },
    facts: [
      { label: 'Role', value: fieldRole },
      { label: 'Client', value: 'Suzy' },
      { label: 'Site', value: 'Lime Ridge Mall, Hamilton' },
      { label: 'Visit', value: 'Two-day visit' },
      { label: 'Worked with', value: 'Store Tech Support and Level 2 support' },
    ],
    fieldTasks: [
      {
        id: 'pos-and-extender',
        title: 'POS & Extender',
        work: 'I set up three POS registers and worked with Store Tech Support on network registration. When the extender showed no signal, I troubleshot the connection with remote Level 2 support.',
        pictures: [
          {
            image: suzyPosImage,
            title: 'POS registers and network extender',
            alt: 'Suzy checkout registers and a technician checking the network extender',
          },
        ],
        result: 'All three registers were connected to the store network and the extender was back online.',
      },
      {
        id: 'switch-and-router',
        title: 'Switch & Router Installation',
        work: 'I installed the switch, router, UPS battery backup, Cloudcover and Grandstream equipment in the server rack. I set up the music amplifier on the shelf.',
        pictures: [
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
        ],
        result: 'The rack equipment and backup power were in place, and the store audio equipment was set up.',
      },
      {
        id: 'workstation-and-phones',
        title: 'Workstation and telephones',
        work: 'I set up the manager’s computer and printer and installed the store telephones.',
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
        result: 'The office and phone equipment were in place at the end of the visit.',
      },
      {
        id: 'cctv-and-counter',
        title: 'CCTV & Counter',
        work: 'The store setup included the digital CCTV camera and the counter.',
        pictures: [
          {
            image: `${imageDirectory}/suzy-cctv-camera-installation.jpg`,
            title: 'Digital CCTV camera installation',
            alt: 'A technician on a stepladder installing a dome CCTV camera in the ceiling',
          },
          {
            image: `${imageDirectory}/suzy-counter-installation.webp`,
            title: 'Installed counter',
            alt: 'Installed counter unit beside a wall outlet',
          },
        ],
        result: 'I installed both during the visit.',
      },
    ],
  },
};
