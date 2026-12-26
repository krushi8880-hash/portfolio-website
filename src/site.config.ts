// Everything about the owner that appears on the site lives here.
export const site = {
  name: 'Rushikesh Teja',
  fullName: 'Kurapati Rushikesh Teja',
  jobTitle: 'Landscape Designer and Horticulturist',
  roleLine: 'Landscape designer and horticulturist, Hyderabad',
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'India',
  email: 'rushikeshteja1804@gmail.com',
  phoneDisplay: '+91 63011 64099',
  phoneTel: '+916301164099',
  whatsappNumber: '916301164099',
  whatsappMessage: 'Hi Rushikesh, I saw your portfolio and would like to talk about a project.',
  linkedIn: 'https://www.linkedin.com/in/rushikesh-kurapati-a539a1236',
  // Turn on once the LinkedIn profile is updated.
  showLinkedIn: false,
  resumePdf: 'Rushikesh_Teja_Resume.pdf',
  portfolioPdf: 'Rushikesh_Teja_Landscape_Portfolio_2026.pdf',
  // Where `npm run photos` copies pictures from. Change it if the folder moves.
  photosDir: 'D:\\Oasis_Application\\7_Website_Photos',
  // Business details for Google (structured data). Keep in step with the Google Business Profile.
  // Individual freelancer, no registered business. Update the name once the consultancy is registered.
  businessName: 'Rushikesh Teja',
  services: [
    'Site study',
    'Planting plans',
    'Landscape layouts: hardscape, plumbing, lighting and irrigation',
    '3D visualisation',
    'Execution and installation',
    'Garden maintenance',
  ],
  clientTypes: ['Homes and villas', 'Farmhouses', 'Terrace gardens', 'Offices and hospitals'],
  areasServed: ['Hyderabad', 'Rangareddy', 'Medchal-Malkajgiri', 'Telangana', 'India'],
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;
