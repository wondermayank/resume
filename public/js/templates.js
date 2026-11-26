// Template library. `ats: true` templates are single-column, standard-heading,
// text-only layouts. Creative templates look great but carry an ATS warning.

export const FONTS = {
  Inter: "'Inter', Arial, sans-serif",
  Lato: "'Lato', Arial, sans-serif",
  Calibri: "Calibri, Carlito, 'Segoe UI', Arial, sans-serif",
  Arial: 'Arial, Helvetica, sans-serif',
  Georgia: "Georgia, 'Times New Roman', serif",
  Merriweather: "'Merriweather', Georgia, serif",
  'Source Serif': "'Source Serif 4', Georgia, serif",
  Poppins: "'Poppins', Arial, sans-serif",
  Garamond: "'EB Garamond', Garamond, Georgia, serif",
};

export const ACCENTS = ['#573AFC', '#1b7a3e', '#0f766e', '#1d4ed8', '#334155', '#111827', '#7c3aed', '#b91c1c', '#c2410c', '#0369a1', '#a16207', '#be185d'];

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ats', label: 'ATS-safe' },
  { id: 'professional', label: 'Classic Professional' },
  { id: 'modern', label: 'Modern Minimal' },
  { id: 'executive', label: 'Corporate Executive' },
  { id: 'fresher', label: 'Student / Fresher' },
  { id: 'senior', label: 'Senior Professional' },
  { id: 'tech', label: 'IT & Software' },
  { id: 'business', label: 'Business & Finance' },
  { id: 'health', label: 'Teaching & Health' },
  { id: 'government', label: 'Government Jobs' },
  { id: 'ca', label: 'CA & Commerce' },
  { id: 'creative', label: 'Creative' },
];

const t = (id, name, category, o) => ({ id, name, category, ats: true, layout: 'single', header: 'left', heading: 'rule', font: 'Inter', accent: '#1b7a3e', photo: false, ...o });

export const TEMPLATES = [
  t('classic', 'Classic Professional', 'professional', { desc: 'Simple, clean, traditional', font: 'Calibri', accent: '#1f2937', heading: 'rule' }),
  t('harvard', 'Harvard', 'professional', { desc: 'Centred serif, university style', font: 'Garamond', accent: '#111827', header: 'center', heading: 'rule-center' }),
  t('banker', 'Banker', 'professional', { desc: 'Conservative, finance & banking', font: 'Georgia', accent: '#1e3a5f', header: 'center', heading: 'caps' }),
  t('govt', 'Government Format', 'professional', { desc: 'Plain and formal for public-sector jobs', font: 'Arial', accent: '#111827', heading: 'underline' }),
  t('modern', 'Modern Minimal', 'modern', { desc: 'Modern typography and spacing', font: 'Inter', accent: '#1b7a3e', heading: 'caps' }),
  t('clarity', 'Clarity', 'modern', { desc: 'Airy layout with accent headings', font: 'Lato', accent: '#0f766e', heading: 'bar' }),
  t('nordic', 'Nordic', 'modern', { desc: 'Quiet, lots of white space', font: 'Inter', accent: '#334155', heading: 'side' }),
  t('techie', 'Tech Lead', 'modern', { desc: 'Crisp for IT & software roles', font: 'Inter', accent: '#1d4ed8', heading: 'caps', header: 'split' }),
  t('executive', 'Corporate Executive', 'executive', { desc: 'For experienced professionals', font: 'Source Serif', accent: '#1e3a5f', header: 'band', heading: 'caps' }),
  t('boardroom', 'Boardroom', 'executive', { desc: 'Strong name, refined serif', font: 'Merriweather', accent: '#334155', header: 'center', heading: 'rule' }),
  t('director', 'Director', 'executive', { desc: 'Bold accents for leadership roles', font: 'Lato', accent: '#0369a1', header: 'band', heading: 'bar' }),
  t('fresher', 'Student / Fresher', 'fresher', { desc: 'Education and projects focused', font: 'Poppins', accent: '#1b7a3e', heading: 'pill' }),
  t('campus', 'Campus Placement', 'fresher', { desc: 'For college placements in India', font: 'Calibri', accent: '#1d4ed8', header: 'center', heading: 'rule' }),
  t('intern', 'Internship Ready', 'fresher', { desc: 'One page, skills up front', font: 'Lato', accent: '#7c3aed', heading: 'bar' }),
  t('graduate', 'Graduate', 'fresher', { desc: 'Simple and confident', font: 'Inter', accent: '#0f766e', heading: 'underline' }),
  t('senior', 'Senior Professional', 'senior', { desc: 'For senior-level candidates', font: 'Source Serif', accent: '#1f2937', heading: 'caps', header: 'split' }),
  t('consultant', 'Consultant', 'senior', { desc: 'Structured for consulting & strategy', font: 'Georgia', accent: '#0f766e', heading: 'rule' }),
  t('manager', 'Manager', 'senior', { desc: 'Achievements first, compact', font: 'Calibri', accent: '#b91c1c', heading: 'bar' }),
  t('govt-job', 'Government Job', 'government', { desc: 'Boxed headings, plain and formal for sarkari forms', font: 'Arial', accent: '#111827', heading: 'box' }),
  t('govt-exam', 'Government Exam Profile', 'government', { desc: 'Centred and neat for SSC, bank and PSU roles', font: 'Calibri', accent: '#1e3a5f', header: 'center', heading: 'rule-center' }),
  t('ca-fresher', 'CA Fresher', 'ca', { desc: 'Education and articleship first, for new CAs', font: 'Georgia', accent: '#1e3a5f', heading: 'bar' }),
  t('ca-inter', 'CA Inter / Articleship', 'ca', { desc: 'Clean layout for CA Inter and commerce students', font: 'Calibri', accent: '#0f766e', heading: 'underline' }),
  t('dev-pro', 'Developer', 'tech', { desc: 'Clean and sharp for software engineers', font: 'Inter', accent: '#573AFC', header: 'split', heading: 'caps' }),
  t('data-analyst', 'Data Analyst', 'tech', { desc: 'Skills and projects stand out', font: 'Lato', accent: '#0369a1', heading: 'bar' }),
  t('it-fresher', 'IT Fresher', 'tech', { desc: 'Projects and skills first for new graduates', font: 'Poppins', accent: '#0f766e', heading: 'pill' }),
  t('sales-pro', 'Sales & Marketing', 'business', { desc: 'Bold band that shows results', font: 'Calibri', accent: '#c2410c', header: 'band', heading: 'caps' }),
  t('accountant', 'Accounts & Finance', 'business', { desc: 'Neat and trusted for accounts roles', font: 'Georgia', accent: '#1e3a5f', header: 'center', heading: 'caps' }),
  t('startup', 'Startup', 'business', { desc: 'Modern and friendly for fast teams', font: 'Poppins', accent: '#be185d', heading: 'underline' }),
  t('teacher', 'Teacher', 'health', { desc: 'Warm and clear for teaching jobs', font: 'Merriweather', accent: '#7c3aed', heading: 'side' }),
  t('medical', 'Medical & Healthcare', 'health', { desc: 'Calm and clean for doctors and nurses', font: 'Lato', accent: '#0f766e', header: 'center', heading: 'rule' }),
  t('minimal-mono', 'Minimal Black', 'modern', { desc: 'Only black text, no colour', font: 'Arial', accent: '#111827', heading: 'underline' }),
  t('elegant', 'Elegant Serif', 'professional', { desc: 'Soft serif look with a rose accent', font: 'Garamond', accent: '#be185d', header: 'center', heading: 'rule-center' }),
  t('wonder', 'Wonder Purple', 'modern', { desc: 'Our own look: purple band and tags', font: 'Inter', accent: '#573AFC', header: 'band', heading: 'pill' }),
  t('compact', 'Compact One Page', 'senior', { desc: 'Fits a lot on one page', font: 'Calibri', accent: '#334155', heading: 'caps' }),
  t('bold-side', 'Bold Sidebar', 'creative', { ats: false, desc: 'Strong sidebar with photo', font: 'Poppins', accent: '#573AFC', layout: 'sidebar', photo: true, heading: 'bar' }),
  t('designer-band', 'Designer Band', 'creative', { ats: false, desc: 'Colour band and photo for designers', font: 'Lato', accent: '#be185d', header: 'band', photo: true, heading: 'pill' }),
  t('creative', 'Creative Sidebar', 'creative', { ats: false, desc: 'Two-column with photo for creatives', font: 'Poppins', accent: '#1b7a3e', layout: 'sidebar', photo: true, heading: 'caps' }),
  t('studio', 'Studio', 'creative', { ats: false, desc: 'Bold header band with photo', font: 'Poppins', accent: '#7c3aed', header: 'band', photo: true, heading: 'pill' }),
  t('portfolio', 'Portfolio', 'creative', { ats: false, desc: 'Designer-friendly with photo', font: 'Lato', accent: '#c2410c', layout: 'sidebar', photo: true, heading: 'bar' }),
  t('influencer', 'Content Creator', 'creative', { ats: false, desc: 'Photo + accent for media roles', font: 'Inter', accent: '#1b7a3e', header: 'split', photo: true, heading: 'caps' }),
];

export const getTemplate = (id) => TEMPLATES.find((x) => x.id === id) || TEMPLATES[0];
