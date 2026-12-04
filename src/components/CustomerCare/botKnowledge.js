// The bot's information. Edit the answers here.
// If two entries match equally, the one listed first wins.
// keywords: words a visitor might type (lowercase). An entry with an empty answer is skipped.
export const fallback =
  'Sorry, I do not have an answer for that yet. Please chat with our team on WhatsApp: +254 740 746 138.';

export const quickQuestions = ['Services', 'Support plans', 'Pricing', 'Contact'];

export const entries = [
  {
    keywords: ['hello', 'hi', 'hey', 'habari', 'good morning', 'good afternoon'],
    answer: 'Hello! Ask me about our services, support plans, pricing or how to contact us.'
  },
  {
    keywords: ['service', 'services', 'offer', 'what do you do'],
    answer: 'We offer web and design, hardware and networks, technical support, and cloud and security services.'
  },
  {
    keywords: ['website', 'web', 'design', 'graphic', 'system', 'marketing'],
    answer: 'We do website development and maintenance, management systems, graphic design and digital marketing.'
  },
  {
    keywords: ['repair', 'fix', 'virus', 'malware', 'troubleshoot', 'slow', 'software', 'upgrade'],
    answer: 'Our technical support covers troubleshooting, software installation, upgrades, cleaning, malware checks and remote helpdesk.'
  },
  {
    keywords: ['computer', 'computers', 'laptop', 'desktop', 'hardware', 'network', 'networking', 'wifi', 'router', 'cctv', 'camera', 'printer', 'ups', 'server'],
    answer: 'We supply and set up computers, networking, CCTV, printers, UPS and server rooms.'
  },
  {
    keywords: ['cloud', 'backup', 'security', 'email setup', 'microsoft', 'google workspace', 'mfa'],
    answer: 'We set up Microsoft 365 and Google Workspace, plan backups, and review and improve your security.'
  },
  {
    keywords: ['price', 'prices', 'pricing', 'cost', 'how much', 'charge', 'charges', 'quote', 'quotation', 'bei'],
    answer: 'Pricing depends on your needs. Send us your details through the contact form and we will clarify the scope and discuss a quote before any work begins.'
  },
  {
    keywords: ['plan', 'plans', 'support plan', 'support plans', 'managed', 'package'],
    answer: 'We have three support plans: Support Essentials, Managed IT, and Security & Recovery. One-time jobs are also welcome.'
  },
  {
    keywords: ['free', 'consultation', 'consult'],
    answer: 'Yes, the first consultation is free. Use the contact form or WhatsApp to arrange it.'
  },
  {
    keywords: ['contact', 'phone', 'call', 'email', 'whatsapp', 'reach', 'number'],
    answer: 'Phone and WhatsApp: +254 740 746 138\nEmail: anontechsupport@gmail.com'
  },
  {
    keywords: ['where', 'location', 'located', 'office', 'nairobi', 'onsite', 'on-site', 'remote', 'visit'],
    answer: 'We are based in Nairobi. Remote or on-site support depends on the issue and your location.'
  },

  // Fill these in when you have the information
  { keywords: ['hours', 'open', 'opening', 'time', 'sunday', 'saturday', 'weekend'], answer: '' },
  { keywords: ['pay', 'payment', 'mpesa', 'm-pesa'], answer: '' },
  { keywords: ['warranty', 'guarantee'], answer: '' }
];
