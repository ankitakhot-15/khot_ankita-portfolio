import { PortfolioData } from '../types';

export const RESUME_PDF_URL =
  '/assets/aistudio/Ankita_Khot_Resume__4__48e436aa.pdf';

export const PROFILE_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.20.42_PM_b15dd2ff.jpeg';

export const initialPortfolioData: PortfolioData = {
  profile: {
    name: 'Ankita Khot',
    handle: 'ankita-khot',
    avatarUrl: PROFILE_PHOTO_URL,
    title: 'Flutter Developer',
    tagline:
      'Flutter Developer with 2 Years of Experience developing cross-platform mobile applications for Android and iOS, Flutter Web portals, Firebase services, Google Maps, payment gateways, and REST API integrations.',
    bio: 'Flutter Developer with 2 years of experience developing cross-platform mobile applications for Android and iOS. Experienced in Dart, GetX state management, REST API integration, Firebase, Google Maps, location tracking, payment gateway integration, and responsive UI development.',
    aboutDetails: {
      overview:
        'Contributed to customer, driver, farm-product delivery, and business-management applications. Over 2 years across Ascensify Technology and freelance client engagements, I have delivered dual customer/driver apps, ride-booking platforms, location-verified order management apps, salesman tracking systems, and Flutter Web consoles.',
      strengths: [
        'Flutter Cross-Platform Apps (Android, iOS & Web)',
        'GetX State Management & Clean Architecture',
        'REST APIs, Firebase Firestore, Realtime DB & FCM',
        'Google Maps & Real-Time Location Tracking',
        'Razorpay Payments & PDF Invoice Generation',
        'Modular Code Structure & Repository Pattern',
      ],
      philosophy:
        'I focus on clean architecture, modular state management, reliable third-party integrations, and responsive interfaces that perform smoothly across Android, iOS, and web viewports.',
      journey:
        'Completed Master of Computer Applications (MCA) at DY Patil Agriculture & Technical University, Talsande, Kolhapur (2025). Built 1.5 years of production engineering experience at Ascensify Technology followed by freelance client deliveries including Hrudaya Travels (Badali Driver Module) and Tracker Company.',
    },
    location: 'Kolhapur, Maharashtra - 416005',
    availability: 'Available for Hire',
    socials: {
      linkedin: 'https://www.linkedin.com/in/ankita-khot-5533312bb',
      email: 'ankitakhot012@gmail.com',
      phone: '+91-9096863092',
      location: 'Kolhapur, Maharashtra - 416005',
      website: 'https://ankita-khot-flutter-developer-portf-ten.vercel.app',
    },
    stats: {
      experienceYears: 2,
      projectsCompleted: 8,
      totalStars: 0,
      contributions: 120,
    },
  },
  projects: [
    {
      id: 'hrudaya-travels',
      title: 'Hrudaya Travels — Badali Driver Module',
      description:
        'Customer & Driver Flutter applications enabling customers to hire verified drivers for their own vehicles with live trip lifecycle and invoice generation.',
      longDescription:
        'Developed dual cross-platform customer and driver applications using Flutter and Dart for Hrudaya Travels (Badali Driver Module). Customer App covers service selection, vehicle details, driver listing and profiles, fare summary, payments, booking status, extra-time approval, ratings, cancellation, and support. Driver App supports online/offline availability, booking requests, pickup navigation, full trip lifecycle (On the Way, Arrived, Start Duty, End Duty), earnings, and booking history.',
      featured: true,
      category: 'Mobile',
      tags: ['Flutter', 'Dart', 'REST APIs', 'Firebase Cloud Messaging', 'Invoice Generation'],
      imageUrl: '/src/assets/images/project_hrudaya_travels_1798639686829.jpg',
      updatedAt: 'May 2026 – Nov 2026',
      keyFeatures: [
        'Customer App: service selection, vehicle details, driver profiles, fare summary & payments',
        'Driver App: online/offline toggle, pickup navigation, trip lifecycle & earnings history',
        'REST APIs & Firebase Cloud Messaging for booking, trip, cancellation & charge alerts',
        'Invoice generation with fare breakdowns, taxes, discounts, and payment status',
      ],
    },
    {
      id: 'tracker-company',
      title: 'Customer App — Tracker Company',
      description:
        'Freelance ride-booking application (May – Jul 2026) built with Flutter and GetX featuring Google Maps, live ride tracking, wallet management, and invoices.',
      longDescription:
        'Developed a customer ride-booking application during a freelance engagement (May – Jul 2026) using Flutter and GetX state management. Implemented user authentication, destination search, Google Maps integration, real-time ride tracking, payments, wallet management, and automated invoice generation. Structured modular REST API integrations for maintainable delivery. Live on Google Play Store.',
      featured: true,
      category: 'Mobile',
      tags: ['Flutter', 'GetX', 'Google Maps', 'Ride Tracking', 'Wallet & Payments', 'Google Play'],
      liveUrl: 'https://play.google.com/store/apps/details?id=user.traker.live',
      imageUrl: '/src/assets/images/project_tracker_company_1798639686894.jpg',
      updatedAt: 'May – Jul 2026 · Google Play',
      keyFeatures: [
        'Authentication, destination search, and Google Maps route integration',
        'Live ride tracking, wallet management, and secure payment flows',
        'Automated invoice generation and maintainable GetX module structure',
        'REST API integration with published Google Play Store release',
      ],
    },
    {
      id: 'vatsalya-farms',
      title: 'Vatsalya Farms — Products Delivery App',
      description:
        'Android & iOS farm-fresh delivery app featuring cart management, real-time background delivery tracking, Firebase Realtime DB, and Razorpay.',
      longDescription:
        'Developed an Android and iOS commerce and delivery application at Ascensify Technology for farm-fresh product browsing, product selection, cart management, and order placement. Implemented real-time and background location tracking to monitor delivery partners, integrated Firebase Realtime Database for customer communication, and connected Razorpay for secure online payments. Published on Google Play Store.',
      featured: true,
      category: 'Mobile',
      tags: ['Flutter', 'Dart', 'Firebase Realtime DB', 'Location Tracking', 'Razorpay', 'Google Play'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.vatsalya',
      imageUrl: '/src/assets/images/project_vatsalya_farms_1798639686892.jpg',
      updatedAt: 'Ascensify · Google Play',
      keyFeatures: [
        'Farm-fresh product browsing, selection, cart management & order placement',
        'Real-time and background location tracking for delivery partners',
        'Firebase Realtime Database customer communication & Razorpay checkout',
        'Responsive UI components optimized across Android and iOS',
      ],
    },
    {
      id: 'yucca-app',
      title: 'Yucca Application',
      description:
        'Order Management & Verification App with location verification, in-store photo authentication, dual-role workflows, and PDF invoice generation.',
      longDescription:
        'Built a location-verified order management system enabling employees and distributors to place structured orders. Orders are authenticated via in-store photos and GPS data. Key features include employee and distributor roles, real-time order tracking, PDF invoice generation, and an admin panel for user management and product updates.',
      featured: true,
      category: 'Mobile',
      tags: ['Flutter', 'Dart', 'Firebase', 'GPS Verification', 'PDF Generation', 'REST APIs'],
      imageUrl: '/src/assets/images/project_yucca_app_1798639687962.jpg',
      keyFeatures: [
        'Location-verified order management system with live GPS tracking',
        'In-store photo and GPS verification for order authentication',
        'Employee and distributor roles with real-time order tracking',
        'PDF invoice generation and admin management for users & products',
      ],
    },
    {
      id: 'om-swaroop-oil',
      title: 'Om Swaroop Oil',
      description:
        'Salesman Tracking & Order Authentication System with daily party visits, barcode scanning, attendance marking, and distance-based payouts.',
      longDescription:
        'Developed a role-based system to assign daily party visits to salesmen and validate coupon collection through live GPS tracking. Implemented barcode scanning, attendance marking, advance payment requests, historical records, and automated distance-based payout calculations.',
      featured: true,
      category: 'Mobile',
      tags: ['Flutter', 'Dart', 'Live GPS Tracking', 'Barcode Scanning', 'Attendance', 'REST APIs'],
      imageUrl: '/src/assets/images/project_om_swaroop_oil_1798643716588.jpg',
      keyFeatures: [
        'Role-based daily party visit assignments for field salesmen',
        'Live GPS validation for coupon collection and attendance marking',
        'Barcode scanning and advance payment request workflows',
        'Historical records and distance-based payout calculations',
      ],
    },
    {
      id: 'bni-web-app',
      title: 'BNI Web Application (Flutter Web)',
      description:
        'Business data management platform built with Flutter Web featuring User, Admin, and Supervisor access, referrals, WhatsApp messaging, and Excel I/O.',
      longDescription:
        'A role-based business data management platform built using Flutter Web with User, Admin, and Supervisor access levels. User features include registration, WhatsApp messaging, referrals, and referral tracking. Admin and Supervisor features include Conclave management, supervisor assignment, user-data management, Excel upload/download, and round management.',
      featured: true,
      category: 'Web',
      tags: ['Flutter Web', 'Dart', 'Role-Based Access', 'WhatsApp Integration', 'Excel Upload/Download'],
      imageUrl: '/src/assets/images/project_bni_web_app_1798643717339.jpg',
      keyFeatures: [
        'Role-based access control for User, Admin, and Supervisor accounts',
        'User registration, WhatsApp messaging, referrals & referral tracking',
        'Conclave management, supervisor assignment & round management',
        'User-data management with Excel upload and download workflows',
      ],
    },
    {
      id: 'amitas-industry',
      title: 'Amitas Industry Web Portal',
      description:
        'Official corporate platform built with Flutter Web featuring industrial product catalogs, client inquiry forms, and business specifications.',
      longDescription:
        'Developed a corporate web portal using Flutter Web for Amitas Industry. Enables visitors to explore specialized industrial machinery and products, submit direct product inquiries, view detailed product specifications, and contact company representatives.',
      featured: false,
      category: 'Web',
      tags: ['Flutter Web', 'Dart', 'Corporate Web', 'Product Catalog', 'Responsive UI'],
      liveUrl: 'https://amitas-industry-1.onrender.com/',
      imageUrl: '/src/assets/images/project_amitas_industry_1798643718190.jpg',
      keyFeatures: [
        'Built using Flutter Web for smooth cross-browser responsiveness',
        'Interactive industrial product catalog with search and category filtering',
        'Direct client inquiry form with contact submission',
        'Optimized asset loading and mobile-friendly navigation',
      ],
    },
    {
      id: 'ganpati-billing-system',
      title: 'Ganpati Store & Billing System',
      description:
        'Personal React & Node.js project for billing, inventory management, advance bookings, and PDF invoice generation.',
      longDescription:
        'Independent full-stack web project created to handle shop management and billing for artisans and stores. Features real-time stock inventory tracking, advance booking records, PDF invoice downloads, and WhatsApp sharing.',
      featured: false,
      category: 'Full Stack',
      tags: ['React', 'TypeScript', 'Node.js', 'Billing System', 'PDF Invoicing'],
      liveUrl: 'https://billingsystem-for-ganpatishop-2.onrender.com/',
      imageUrl:
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
      keyFeatures: [
        'Inventory management for items and advance booking status',
        'Automated PDF tax invoice generation and instant download',
        'Direct WhatsApp invoice sharing with customers',
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-freelance',
      role: 'Freelance Flutter Developer',
      company: 'Client Projects',
      location: 'Kolhapur / Remote',
      startDate: 'May 2026',
      endDate: 'Nov 2026',
      current: false,
      type: 'Freelance',
      summary:
        'Delivered production cross-platform mobile applications for travel/driver dispatch and ride-booking clients using Flutter, Dart, GetX, Firebase, and Google Maps.',
      highlights: [
        'Hrudaya Travels — Badali Driver Module: built Customer & Driver apps with vehicle details, driver profiles, fare summary, trip lifecycle (On the Way, Arrived, Start Duty, End Duty), earnings, and booking history.',
        'Integrated REST APIs and Firebase Cloud Messaging for booking, trip, cancellation, additional-charge, and invoice notifications.',
        'Implemented invoice generation with fare breakdowns, taxes, discounts, and payment status.',
        'Tracker Company Customer App (May – Jul 2026): delivered ride-booking app with Flutter, GetX, authentication, Google Maps, live ride tracking, wallet management, payments, and invoices (live on Google Play Store).',
      ],
      techStack: [
        'Flutter',
        'Dart',
        'GetX',
        'REST APIs',
        'Firebase Cloud Messaging',
        'Google Maps',
        'Invoice Generation',
      ],
    },
    {
      id: 'exp-ascensify',
      role: 'Flutter Developer',
      company: 'Ascensify Technology',
      location: 'Kolhapur',
      startDate: '1.5 Years',
      endDate: 'Previous Role',
      current: false,
      type: 'Full-time',
      summary:
        'Developed cross-platform mobile and web applications using Flutter & Dart, contributing to UI development, state management, REST API integration, and responsive layouts.',
      highlights: [
        'Worked with Firebase services and followed clean architecture, modular code structure, and maintainable repository-pattern practices.',
        'Vatsalya Farms (Android & iOS): built farm-fresh product browsing, cart management, and order placement flows (Google Play Store).',
        'Implemented real-time and background location tracking to monitor delivery partners across active deliveries.',
        'Integrated Firebase Realtime Database for customer communication and Razorpay for secure online payments.',
      ],
      techStack: [
        'Flutter',
        'Dart',
        'Flutter Web',
        'Firebase Realtime DB',
        'Firestore',
        'Razorpay',
        'Location Tracking',
        'Clean Architecture',
      ],
    },
  ],
  education: [
    {
      id: 'edu-mca-dyp',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'DY Patil Agriculture & Technical University, Talsande, Kolhapur',
      location: 'Talsande, Kolhapur',
      graduationYear: '2025',
      gpaOrHonors: 'MCA Graduate',
      details:
        'Comprehensive postgraduate program covering Mobile Application Development, Database Management Systems, Software Architecture, and Cloud Services.',
    },
  ],
  certifications: [
    {
      id: 'cert-flutter-dev',
      name: 'Cross-Platform Flutter & Dart Engineering',
      issuer: 'Ascensify Technology',
      date: '2024',
      badgeIcon: 'Smartphone',
    },
    {
      id: 'cert-firebase-api',
      name: 'Firebase Services, Maps & Payment Gateways',
      issuer: 'Production Client & Industry Work',
      date: '2025 – 2026',
      badgeIcon: 'Cloud',
    },
  ],
  skills: [
    { name: 'Flutter (Android, iOS & Web)', level: 95, category: 'Mobile', yearsExp: 2 },
    { name: 'Dart', level: 95, category: 'Mobile', yearsExp: 2 },
    { name: 'GetX State Management', level: 90, category: 'Mobile', yearsExp: 2 },
    { name: 'Clean Architecture & Repository Pattern', level: 90, category: 'Mobile', yearsExp: 2 },
    { name: 'REST APIs Integration', level: 93, category: 'Backend', yearsExp: 2 },
    { name: 'Razorpay Payment Gateway', level: 88, category: 'Backend', yearsExp: 1.5 },
    { name: 'PDF Invoice Generation', level: 90, category: 'Backend', yearsExp: 1.5 },
    { name: 'Firebase (Firestore, Realtime DB, FCM)', level: 92, category: 'Cloud & DevOps', yearsExp: 2 },
    { name: 'Google Maps & Location Tracking', level: 90, category: 'Cloud & DevOps', yearsExp: 2 },
    { name: 'Push Notifications & Barcode Scanning', level: 86, category: 'Cloud & DevOps', yearsExp: 1.5 },
    { name: 'React & TypeScript (Personal Projects)', level: 82, category: 'Frontend' },
    { name: 'Git, Android Studio & VS Code', level: 92, category: 'Tools & Methods', yearsExp: 2 },
  ],
};
