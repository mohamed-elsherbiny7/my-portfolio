import maqadyPreview from '../assets/project-maqady.jpg'
import shopmartPreview from '../assets/project-shopmart.jpg'
import alfolkPreview from '../assets/project-alfolk.jpg'
import euniPreview from '../assets/project-euni.jpg'

export const projects = [
  {
    number: '01',
    title: 'Maqady',
    subtitle: 'Cinema discovery & admin platform',
    description: 'A full-stack cinema experience with secure authentication, role-based administration, payment reconciliation and sensitive-data-safe reporting.',
    tags: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind'],
    link: 'https://maqady.vercel.app/',
    image: maqadyPreview,
  },
  {
    number: '02',
    title: 'ShopMart',
    subtitle: 'Modern e-commerce experience',
    description: 'A polished shopping platform with product discovery, persisted cart and wishlist, protected checkout and complete order history.',
    tags: ['Next.js', 'TypeScript', 'Zustand', 'REST APIs'],
    link: 'https://e-commerce-shop-mark.vercel.app/products',
    image: shopmartPreview,
  },
  {
    number: '03',
    title: 'Alfolk Foundation',
    subtitle: 'Gamified learning dashboard',
    description: 'An Arabic RTL platform that helps families and administrators track learning, mini-games, progress, notifications and reports.',
    tags: ['React', 'Vite', 'JavaScript', 'RTL'],
    link: 'https://alfolk-dashboard.vercel.app/dashboard',
    image: alfolkPreview,
  },
  {
    number: '04',
    title: 'eUni',
    subtitle: 'Role-based education management MVP',
    description: 'A role-based education platform for students, instructors and administrators, organized around courses and academic workflows.',
    tags: ['Student Dashboard', 'Instructor Dashboard', 'Admin Dashboard', 'Assignment Tracking', 'Grades', 'Calendars', 'User & Course Management', 'Analytics'],
    link: 'https://euni-mvp.vercel.app/',
    image: euniPreview,
  },
]
