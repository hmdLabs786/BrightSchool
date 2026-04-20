import { NavItem, Facility, Testimonial, EventNews, GalleryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Contact Us', href: '/contact' },
];

export const FACILITIES: Facility[] = [
  {
    title: 'Modern Classrooms',
    description: 'Spacious, well-ventilated, and equipped with modern teaching aids.',
    icon: 'School',
    image: 'https://picsum.photos/seed/khi-school-learning/800/600',
  },
  {
    title: 'Computer Lab',
    description: 'State-of-the-art computers with high-speed internet for digital literacy.',
    icon: 'Monitor',
    image: 'https://picsum.photos/seed/coding-kids/800/600',
  },
  {
    title: 'Library',
    description: 'A vast collection of books, journals, and digital resources for curious minds.',
    icon: 'BookOpen',
    image: 'https://picsum.photos/seed/study-library/800/600',
  },
  {
    title: 'Safe Playground',
    description: 'Dedicated space for physical activities and sports under supervision.',
    icon: 'Play',
    image: 'https://picsum.photos/seed/school-play/800/600',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ahmed Khan',
    role: 'Parent',
    content: 'Bright School has transformed my child\'s confidence. The teachers are exceptionally dedicated.',
    image: 'https://picsum.photos/seed/smiling-parent/100/100',
  },
  {
    name: 'Sara Siddiqui',
    role: 'Alumna',
    content: 'The academic foundation I received here helped me excel in my further studies.',
    image: 'https://picsum.photos/seed/success-student/100/100',
  },
];

export const NEWS_EVENTS: EventNews[] = [
  {
    id: '1',
    title: 'Annual Sports Day 2024',
    date: 'Dec 15, 2024',
    excerpt: 'Join us for a day of athletic excellence and school spirit.',
    image: 'https://picsum.photos/seed/sports/800/600',
    category: 'Event',
  },
  {
    id: '2',
    title: 'Admissions Open for 2025',
    date: 'Jan 01, 2025',
    excerpt: 'Secure your child\'s future at Karachi\'s premier educational institute.',
    image: 'https://picsum.photos/seed/admissions/800/600',
    category: 'News',
  },
];

export const GALLERY: GalleryItem[] = [
  { id: '1', title: 'Science Fair', image: 'https://picsum.photos/seed/science/800/600', category: 'Events' },
  { id: '2', title: 'Graduation Ceremony', image: 'https://picsum.photos/seed/grad/800/600', category: 'Events' },
  { id: '3', title: 'Art Workshop', image: 'https://picsum.photos/seed/art/800/600', category: 'Activities' },
  { id: '4', title: 'Morning Assembly', image: 'https://picsum.photos/seed/assembly/800/600', category: 'Daily' },
  { id: '5', title: 'Lab Session', image: 'https://picsum.photos/seed/lab/800/600', category: 'Academics' },
  { id: '6', title: 'Sports Practice', image: 'https://picsum.photos/seed/practice/800/600', category: 'Sports' },
];
