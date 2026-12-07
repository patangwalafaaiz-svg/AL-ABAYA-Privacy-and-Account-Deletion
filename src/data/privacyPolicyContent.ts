export interface PrivacyPolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  confirmationNote?: string;
  showAccountDeletionLink?: boolean;
  showContactCard?: boolean;
}

export const PRIVACY_POLICY_HERO = {
  brandLabel: 'AL ABAYA · Legal & Privacy Governance',
  title: 'AL ABAYA Privacy Policy',
  subtitle:
    'How AL ABAYA handles information across the Customer App, Seller App, and marketplace backend systems—presented with clear separation between verified behavior and details pending final confirmation.',
  scopeNote: 'Applies to: AL ABAYA Customer App · AL ABAYA Seller App · Official Policy Portal',
} as const;

export const PRIVACY_POLICY_SECTIONS: PrivacyPolicySection[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction',
    paragraphs: [
      'AL ABAYA operates an online modest fashion marketplace consisting of separate mobile applications for buyers (AL ABAYA Customer App) and merchants (AL ABAYA Seller App). This Privacy Policy explains how information is collected, used, stored, and handled across both applications and related backend services.',
      'This document reflects only practices verified against the current AL ABAYA platform architecture. Wherever operational details depend on mobile app configuration or third-party integrations not present in this policy portal repository, those items are explicitly flagged as requiring confirmation.',
    ],
    confirmationNote:
      'Effective date and legal entity registration details require confirmation prior to final publication.',
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'Depending on whether you use the AL ABAYA Customer App or the AL ABAYA Seller App, the AL ABAYA platform processes information required to operate user authentication, marketplace commerce, seller settlements, file storage, and account deletion requests.',
    ],
    bullets: [
      'Authentication account records managed through Firebase Authentication.',
      'Order records and payment records associated with marketplace purchases.',
      'Commission records and payout records associated with seller activity.',
      'Files uploaded to or stored within Firebase Storage.',
      'Account deletion request audit records generated when a deletion request is submitted.',
    ],
    confirmationNote:
      'Specific mobile app registration fields, optional profile fields, device diagnostics, and analytics or crash-reporting telemetry (if enabled in the Customer or Seller apps) require confirmation against the mobile app codebases.',
  },
  {
    id: 'account-information',
    number: '03',
    title: 'Account Information',
    paragraphs: [
      'User sign-in and account identity across AL ABAYA are managed using Firebase Authentication. Your authentication account enables authorized access to the Customer App or Seller App.',
      'When an account deletion request is successfully processed, your Firebase Authentication account is deleted and you will no longer be able to sign in using that account.',
    ],
    confirmationNote:
      'The exact sign-in methods enabled in Firebase Authentication (such as email/password, phone authentication, or federated sign-in) and any additional profile fields stored in backend user documents require confirmation.',
  },
  {
    id: 'customer-information',
    number: '04',
    title: 'Customer Information',
    paragraphs: [
      'In the AL ABAYA Customer App, customers maintain an authenticated account accessible through the Profile section, where they can also submit a Request Account Deletion action.',
      'Customer marketplace activity generates order records and payment records that are maintained by the AL ABAYA backend.',
    ],
    confirmationNote:
      'Specific customer profile details collected during registration, browsing, or checkout (such as customer name, phone number, wishlist data, or profile media) require confirmation from the Customer App.',
  },
  {
    id: 'seller-information',
    number: '05',
    title: 'Seller Information',
    paragraphs: [
      'In the AL ABAYA Seller App, sellers maintain an authenticated merchant account accessible through the Profile section, where they can also submit a Request Account Deletion action.',
      'Seller activity is linked to marketplace commission records, payout records, and commission and payout verification workflows. Uploaded media or store assets may also be stored as Firebase Storage files.',
    ],
    confirmationNote:
      'Specific seller onboarding fields, business or identity verification details, and payout destination details collected in the Seller App require confirmation.',
  },
  {
    id: 'orders-and-transactions',
    number: '06',
    title: 'Orders and Transaction Information',
    paragraphs: [
      'The AL ABAYA backend records and retains order records, payment records, commission records, and payout records to process marketplace purchases, calculate commissions, and administer seller payouts.',
      'For seller accounts, outstanding commissions or unresolved payout requests are checked before an account deletion request can be completed.',
    ],
    confirmationNote:
      'The specific payment method metadata stored and the exact names of any third-party payment gateways integrated into the Customer or Seller apps require confirmation.',
  },
  {
    id: 'location-and-address',
    number: '07',
    title: 'Location and Address Information',
    paragraphs: [
      'An online marketplace typically handles delivery or pickup address information to fulfill physical orders. However, this standalone policy repository does not have access to the Customer or Seller mobile app source code.',
    ],
    confirmationNote:
      'Whether the AL ABAYA Customer App or Seller App collects shipping/pickup addresses, saved address books, or device location permissions (GPS or approximate location) requires confirmation before specifying exact location practices.',
  },
  {
    id: 'how-we-use-information',
    number: '08',
    title: 'How We Use Information',
    paragraphs: [
      'Based on the verified AL ABAYA architecture, information is used strictly for core marketplace and governance functions:',
    ],
    bullets: [
      'Authenticating Customer and Seller accounts via Firebase Authentication.',
      'Fulfilling marketplace orders and maintaining order and payment records.',
      'Calculating marketplace commissions and verifying or processing seller payouts.',
      'Storing marketplace media or related assets in Firebase Storage.',
      'Processing account deletion requests, performing required commission and payout checks, and maintaining deletion audit records.',
      'Responding to privacy and account inquiries sent to supportalabaya@gmail.com.',
    ],
    confirmationNote:
      'Any secondary uses such as push notifications, promotional messaging, or product personalization require confirmation.',
  },
  {
    id: 'information-sharing-third-party',
    number: '09',
    title: 'Information Sharing and Third-Party Services',
    paragraphs: [
      'AL ABAYA relies on cloud infrastructure services identified in the current platform architecture to run authentication, file storage, and commission processing:',
    ],
    bullets: [
      'Firebase (Firebase Authentication and Firebase Storage) for user authentication and file storage.',
      'Cloudflare (Cloudflare Commission Worker) for commission and payout processing workflows.',
    ],
    confirmationNote:
      'Specific third-party payment processors, shipping or logistics couriers, notification providers, and analytics tools used by the Customer or Seller apps require confirmation. No external payment provider or vendor names are listed without verification.',
  },
  {
    id: 'data-security',
    number: '10',
    title: 'Data Security',
    paragraphs: [
      'Account authentication across AL ABAYA is handled through Firebase Authentication, and account deletion requests undergo backend review and verification checks before completion.',
      'No method of electronic storage or transmission can be guaranteed completely secure, and AL ABAYA does not claim unverified third-party security certifications.',
    ],
    confirmationNote:
      'Specific technical safeguards, transport or storage encryption details, and formal security audit measures implemented in the Firebase and Cloudflare backend require confirmation.',
  },
  {
    id: 'data-retention',
    number: '11',
    title: 'Data Retention',
    paragraphs: [
      'AL ABAYA distinguishes between deleting a Firebase Authentication account and retaining backend business records. Even after an account deletion request reaches Completed status, certain records may be retained for legitimate financial, legal, security, or business requirements:',
    ],
    bullets: [
      'Order records',
      'Payment records',
      'Commission records',
      'Payout records',
      'Firebase Storage files',
      'Account deletion request audit records',
    ],
    confirmationNote:
      'No fixed retention period is stated here because exact retention schedules across Firestore, Firebase Storage, and financial ledgers require confirmation.',
  },
  {
    id: 'account-deletion',
    number: '12',
    title: 'Account Deletion',
    paragraphs: [
      'Customers and Sellers can submit an account deletion request directly from the Profile section of the AL ABAYA Customer App or AL ABAYA Seller App by selecting Request Account Deletion and confirming the request.',
      'Tapping Request Account Deletion initiates review and does not immediately delete every associated record. Seller account deletion may be delayed if outstanding commission or unresolved payout requests exist. Requests progress through Pending, Processing, and Completed statuses, and successful processing deletes the Firebase Authentication account so the user can no longer sign in.',
    ],
    showAccountDeletionLink: true,
  },
  {
    id: 'childrens-privacy',
    number: '13',
    title: "Children's Privacy",
    paragraphs: [
      'AL ABAYA Customer and Seller applications are designed for marketplace buyers and sellers and are not intended to knowingly collect personal information from children below the legally permitted age without appropriate consent.',
    ],
    confirmationNote:
      'The applicable minimum age threshold (for example, 13, 16, or 18 depending on operating jurisdictions and Terms & Conditions) requires confirmation.',
  },
  {
    id: 'user-privacy-rights',
    number: '14',
    title: 'User Privacy Rights',
    paragraphs: [
      'You may request the deletion of your AL ABAYA account at any time through the in-app Request Account Deletion feature in the Customer App or Seller App. You may also contact our support team at supportalabaya@gmail.com with questions regarding your account deletion status, privacy, or personal information.',
    ],
    confirmationNote:
      'Additional statutory rights and self-service workflows (such as profile data export, correction mechanisms, or regional regulatory rights under applicable privacy laws) require confirmation.',
  },
  {
    id: 'changes-to-policy',
    number: '15',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'AL ABAYA may update this Privacy Policy from time to time to reflect confirmed mobile application updates, backend processing changes, or legal and regulatory requirements. Updated versions will be published on this page at /privacy-policy.',
    ],
    confirmationNote:
      'Notification procedures for material policy updates (such as in-app notices or email announcements) require confirmation.',
  },
  {
    id: 'contact-information',
    number: '16',
    title: 'Contact Information',
    paragraphs: [
      'If you have questions about this Privacy Policy, your personal information, or account deletion across the AL ABAYA Customer App or Seller App, please contact our support team using the official email below.',
    ],
    showContactCard: true,
  },
];
