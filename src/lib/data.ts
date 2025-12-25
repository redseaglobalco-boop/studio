
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export const specialOffers = [
  {
    id: 1,
    title: 'باقات سياحية',
    description: 'اكتشف العالم مع باقاتنا السياحية المتكاملة',
    image: getImage('tour-package-1'),
  },
  {
    id: 2,
    title: 'باقات العمرة المميزة',
    description: 'عمرة رجب بأفضل الأسعار والخدمات.',
    image: getImage('offer-2'),
  },
  {
    id: 3,
    title: 'سفر بري مريح وآمن',
    description: 'استمتع برحلات برية فاخرة بين مدن المملكة واليمن.',
    image: getImage('offer-3'),
  },
];

export const services = [
  { name: 'تذاكر الطيران', href: '/flights', icon: 'Plane' },
  { name: 'النقل البري', href: '/transport', icon: 'Bus' },
  { name: 'الحج والعمرة', href: '/hajj-umrah', icon: 'Kaaba' },
  { name: 'الباقات السياحية', href: '/tours', icon: 'Map' },
];

export const bestOffers = [
  {
    id: 1,
    title: 'رحلة إلى المالديف',
    description: 'استمتع بأجواء استوائية ساحرة.',
    price: 'اطلب السعر',
    image: getImage('best-offer-1'),
  },
  {
    id: 2,
    title: 'باقة حج ميسر',
    description: 'شاملة الطيران والسكن.',
    price: 'اطلب السعر',
    image: getImage('best-offer-2'),
  },
  {
    id: 3,
    title: 'رحلة برية إلى الرياض',
    description: 'باصات حديثة ومكيفة.',
    price: 'اطلب السعر',
    image: getImage('best-offer-3'),
  },
];

export const hajjUmrahPackages = [
    {
        type: 'عمرة اقتصادية',
        price: 'اطلب السعر',
        duration: 'إقامة مريحة',
        services: ['فنادق 3 نجوم', 'طيران مباشر', 'نقل داخلي'],
        image: getImage('hajj-package'),
    },
    {
        type: 'عمرة VIP',
        price: 'اطلب السعر',
        duration: 'إقامة فاخرة',
        services: ['فنادق 5 نجوم', 'طيران أعمال', 'بوفيه مفتوح'],
        image: getImage('hajj-package'),
    },
    {
        type: 'حج ميسر',
        price: 'اطلب السعر',
        duration: 'شاملة',
        services: ['مخيمات مكيفة', 'طيران مباشر', 'جميع الوجبات'],
        image: getImage('hajj-package'),
    },
];

export const tourPackages = [
    {
        country: 'تركيا',
        days: 'باقة مميزة',
        price: 'اطلب السعر',
        image: getImage('tour-package-1')
    },
    {
        country: 'مصر',
        days: 'باقة مميزة',
        price: 'اطلب السعر',
        image: getImage('tour-package-2')
    },
    {
        country: 'جورجيا',
        days: 'باقة مميزة',
        price: 'اطلب السعر',
        image: getImage('tour-package-3')
    },
];

export const bookings = [
  { id: 'BK001', customer: 'أحمد محمد', service: 'تذكرة طيران', date: '2024-07-20', status: 'مؤكد' },
  { id: 'BK002', customer: 'فاطمة علي', service: 'نقل بري', date: '2024-07-21', status: 'قيد الانتظار' },
  { id: 'BK003', customer: 'باقة عمرة', date: '2024-07-18', status: 'مكتمل' },
  { id: 'BK004', customer: 'سارة حسين', service: 'باقة سياحية', date: '2024-07-22', status: 'ملغي' },
];

export const users = [
    { id: 'USR01', name: 'علي الأحمد', email: 'admin@example.com', role: 'Admin' },
    { id: 'USR02', name: 'نورة سالم', email: 'staff@example.com', role: 'Staff' },
    { id: 'USR03', name: 'يوسف خالد', email: 'viewer@example.com', role: 'Viewer' },
];

export const adminNavItems = [
    { href: '/admin/dashboard', label: 'لوحة التحكم', icon: 'LayoutDashboard' },
    { href: '/admin/dashboard/bookings', label: 'إدارة الحجوزات', icon: 'ListOrdered' },
    { href: '/admin/dashboard/offers', label: 'إدارة العروض', icon: 'Tags' },
    { href: '/admin/dashboard/users', label: 'إدارة المستخدمين', icon: 'Users' },
    { href: '/admin/dashboard/settings', label: 'الإعدادات', icon: 'Settings' },
];
