export interface Testimonial {
  id: string;
  headline: string;
  quote: string;
  author: string;
  location: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    headline: '"A beautiful addition to my daily routine."',
    quote:
      'The quality, presentation and overall experience exceeded my expectations. Everything feels carefully selected and beautifully delivered.',
    author: 'Ananya R.',
    location: 'Bangalore, India',
  },
  {
    id: 't2',
    headline: '"Finally, skincare that feels calm and considered."',
    quote:
      'Every product I ordered arrived impeccably packaged with clear routine guidance. My skin barrier has never felt more balanced.',
    author: 'Meera K.',
    location: 'Hyderabad, India',
  },
  {
    id: 't3',
    headline: '"My go-to destination for authentic essentials."',
    quote:
      'No guesswork, no overwhelming clutter—just thoughtfully curated beauty and wellness staples that actually deliver visible results.',
    author: 'Sana M.',
    location: 'Mumbai, India',
  },
  {
    id: 't4',
    headline: '"Every delivery feels like receiving a thoughtful gift."',
    quote:
      'From the oxblood ribbon wrap to the carefully chosen formulations inside, Lowkey elevates the everyday ritual of self-care.',
    author: 'Divya N.',
    location: 'Chennai, India',
  },
  {
    id: 't5',
    headline: '"Simple, effective, and genuinely enjoyable to use."',
    quote:
      'The Red Acne Body Wash and NAD EGF Serum have become permanent staples on my shelf. Seamless checkout and prompt delivery every time.',
    author: 'Karthik V.',
    location: 'Pune, India',
  },
];
