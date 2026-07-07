export type SiteRoute = {
  href: string;
  label: string;
};

export const siteRoutes: SiteRoute[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/testimonial", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export const courseRoutes: SiteRoute[] = [
  { href: "/technical-course", label: "Technical Courses" },
  { href: "/entrance-exams", label: "Entrance Coaching Courses" },
  { href: "/competitve-exams", label: "Competitive Exams Courses" },
  { href: "/career-development", label: "Career Development Courses" },
  { href: "/young-innovators", label: "Young Innovators Courses" },
  { href: "/professional-training", label: "Professional Training Courses" },
  { href: "/digital-creative", label: "Digital & Creative Courses" },
  { href: "/tutions", label: "Tuitions" },
];
