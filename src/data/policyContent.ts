export type PageRoute = 'deletion-policy' | 'home' | 'privacy-policy' | 'terms-conditions';

export interface NavItem {
  id: PageRoute;
  label: string;
  href: string;
}

export interface RetainedRecordItem {
  title: string;
  description: string;
  category: string;
}

export interface DeletionStatusItem {
  status: 'Pending' | 'Processing' | 'Completed';
  summary: string;
  note: string;
}

export const BRAND_CONFIG = {
  name: 'AL ABAYA',
  tagline: 'Shop • Sell • Grow',
  copyright: 'Copyright © 2026 AL ABAYA. All rights reserved.',
  supportEmail: 'supportalabaya@gmail.com',
  supportMailto: 'mailto:supportalabaya@gmail.com?subject=AL%20ABAYA%20Account%20Deletion%20Support',
  logoSrc: '/assets/aistudio/AL-ABAYA-Customer-Logo_3c50b06b.png',
  logoAlt: 'AL ABAYA Official Brand Logo',
  visuals: {
    hero: '/src/assets/images/hero_abaya_editorial_1796625566874.jpg',
    fabricDetail: '/src/assets/images/fabric_embroidery_closeup_1796625567587.jpg',
    customerBoutique: '/src/assets/images/boutique_customer_editorial_1796625568278.jpg',
    sellerAtelier: '/src/assets/images/atelier_seller_craftsmanship_1796625568324.jpg',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'privacy-policy', label: 'Privacy Policy', href: '#privacy-policy' },
  { id: 'terms-conditions', label: 'Terms & Conditions', href: '#terms-and-conditions' },
  { id: 'deletion-policy', label: 'Account Deletion Policy', href: '#account-deletion-policy' },
];

export const HERO_CONTENT = {
  brandLabel: 'AL ABAYA',
  heading: 'ACCOUNT DELETION POLICY',
  supportingText:
    'Your privacy matters to us. Learn how to request account deletion and understand how your information is handled.',
  highlights: [
    {
      title: 'In-App Request',
      detail: 'Self-service deletion requests inside both Customer and Seller apps.',
    },
    {
      title: 'Verified Review',
      detail: 'Processed after applicable commission, payout, and operational checks.',
    },
    {
      title: 'Clear Record Distinction',
      detail: 'Separates Firebase Authentication closure from retained business records.',
    },
  ],
} as const;

export const DELETION_STEPS_CONTENT = {
  sectionTitle: 'How to Delete Your Account',
  sectionSubtitle:
    'Submit an account deletion request directly from your mobile application. Selecting Request Account Deletion initiates the review process and does not immediately delete every associated record.',
  customer: {
    title: 'Customer Account',
    appName: 'AL ABAYA Customer App',
    steps: [
      'Open the AL ABAYA Customer App.',
      'Go to your Profile section.',
      'Select Request Account Deletion.',
      'Confirm your request.',
      'Your request will be processed through our account deletion system.',
    ],
    note: 'Submitting a customer deletion request enters your request into the account deletion system for processing.',
  },
  seller: {
    title: 'Seller Account',
    appName: 'AL ABAYA Seller App',
    steps: [
      'Open the AL ABAYA Seller App.',
      'Go to your Profile section.',
      'Select Request Account Deletion.',
      'Confirm your request.',
      'Your request will be processed after applicable commission and payout checks.',
    ],
    note: 'Seller deletion may be delayed if outstanding commission or unresolved payout requests exist.',
  },
  importantClarification:
    'Important: Tapping Request Account Deletion submits your deletion request for review and processing. It does not immediately delete every associated record across AL ABAYA systems.',
} as const;

export const ACCOUNT_OUTCOME_CONTENT = {
  sectionTitle: 'What Happens After Account Deletion?',
  sectionSubtitle:
    'Once your deletion request passes required checks and is successfully processed, account authentication is closed while necessary business records remain governed by retention rules.',
  points: [
    {
      title: 'Firebase Authentication Deletion',
      description:
        'The Firebase Authentication account is deleted after successful processing.',
    },
    {
      title: 'Sign-In Access Disabled',
      description:
        'The user will no longer be able to sign in using the deleted account.',
    },
    {
      title: 'Deletion Request Audit Record',
      description:
        'The deletion request record may be retained for audit and processing.',
    },
    {
      title: 'Legal, Financial & Operational Scope',
      description:
        'Other stored business records may remain subject to legal, financial and operational requirements.',
    },
  ],
} as const;

export const DATA_RETENTION_CONTENT = {
  sectionTitle: 'What Data May Be Retained?',
  intro:
    'AL ABAYA clearly distinguishes account authentication deletion from the retention of other stored data. While successful processing deletes your Firebase Authentication account and disables future sign-in, certain backend records may remain retained for legitimate financial, legal, security or business requirements.',
  distinction: {
    authTitle: 'Account Authentication Deletion',
    authDescription:
      'Deletes your Firebase Authentication account after successful processing so you can no longer sign in.',
    recordsTitle: 'Other Stored Business & System Records',
    recordsDescription:
      'Deleting authentication access does not automatically remove transactional records, financial ledgers, or stored files governed by business and legal requirements.',
  },
  retainedRecords: [
    {
      title: 'Order records',
      category: 'Commerce',
      description:
        'Historical purchase and fulfillment details retained for dispute resolution, accounting, and legal compliance.',
    },
    {
      title: 'Payment records',
      category: 'Financial',
      description:
        'Transaction logs and payment references retained to satisfy financial reporting, reconciliation, and security obligations.',
    },
    {
      title: 'Commission records',
      category: 'Marketplace',
      description:
        'Marketplace commission records required for accurate seller settlement and financial auditing.',
    },
    {
      title: 'Payout records',
      category: 'Disbursement',
      description:
        'Seller payout histories and disbursement records preserved for financial reconciliation and compliance.',
    },
    {
      title: 'Firebase Storage files',
      category: 'Storage',
      description:
        'Files stored in Firebase Storage that persist outside of Firebase Authentication.',
    },
    {
      title: 'Account deletion request audit records',
      category: 'Governance',
      description:
        'Records documenting the submission, verification, and processing outcome of account deletion requests.',
    },
  ] as RetainedRecordItem[],
  closingNote:
    'These records may be retained strictly where required for legitimate financial, legal, security or business requirements. No fixed retention duration is guaranteed or stated in advance.',
} as const;

export const REQUEST_STATUS_CONTENT = {
  sectionTitle: 'Deletion Request Status',
  sectionSubtitle:
    'Every submitted request moves through defined stages. Processing may be delayed if additional verification or seller financial checks are required.',
  statuses: [
    {
      status: 'Pending',
      summary: 'Your account deletion request has been submitted and awaits verification.',
      note: 'A request may remain pending if additional verification or seller commission and payout checks are required.',
    },
    {
      status: 'Processing',
      summary: 'Your account eligibility and required checks are actively being processed.',
      note: 'Processing remains underway until applicable verification, financial, and operational checks are complete.',
    },
    {
      status: 'Completed',
      summary: 'Your Firebase Authentication account has been deleted and sign-in is disabled.',
      note: 'Retained business and audit records remain governed by the data retention rules described above.',
    },
  ] as DeletionStatusItem[],
} as const;

export const SUPPORT_CONTENT = {
  heading: 'Need Help?',
  text: 'For questions about account deletion, privacy or your personal information, contact our support team.',
  buttonLabel: 'Contact Support',
  email: BRAND_CONFIG.supportEmail,
  mailtoHref: BRAND_CONFIG.supportMailto,
  guidance:
    'Please mention whether your inquiry relates to the AL ABAYA Customer App or Seller App and include the email address associated with your account.',
} as const;

export const PLACEHOLDER_PAGES = {
  home: {
    eyebrow: 'Marketplace Overview · Placeholder Page',
    title: 'AL ABAYA Marketplace',
    description:
      'AL ABAYA brings together modest luxury buyers and independent sellers through dedicated Customer and Seller mobile apps. The full web storefront is currently a placeholder while our Account Deletion Policy portal is live.',
    cards: [
      {
        title: 'AL ABAYA Customer App',
        text: 'Browse curated modest fashion, manage orders, and submit account deletion requests directly in your Profile section.',
      },
      {
        title: 'AL ABAYA Seller App',
        text: 'Manage collections, fulfill customer orders, and complete commission and payout settlements from your merchant dashboard.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal Documentation · Placeholder Page',
    title: 'Privacy Policy',
    description:
      'The full AL ABAYA Privacy Policy page is currently a placeholder and will be published here once finalized. Please review our Account Deletion Policy for details on account deletion and retained records.',
  },
  terms: {
    eyebrow: 'Legal Documentation · Placeholder Page',
    title: 'Terms & Conditions',
    description:
      'The full AL ABAYA Terms & Conditions page is currently a placeholder and will be published here once finalized. Refer to our Account Deletion Policy for deletion procedures and seller payout verification requirements.',
  },
} as const;
