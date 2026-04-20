export interface NavItem {
  label: string;
  href: string;
}

export interface Facility {
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface EventNews {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  category: 'Event' | 'News';
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
}
