export interface FormData {
  // Contact Information (Step 1)
  primaryContactName: string;
  projectEmail: string;
  projectMobile: string;
  publicEmail: string;
  assistantName: string;
  assistantEmail: string;
  assistantPhone: string;
  timeZone: string;

  // Digital Footprint (Step 2)
  ownsMainDomain: 'yes' | 'no' | 'not_sure' | '';
  domainsOwned: string;
  domainRegistrar: string;
  socialLinks: string;

  // Identity Core (Step 3)
  oneSentenceIntro: string;
  currentTitles: string;
  shortBio: string;
  fullBio: string;
  awardsMedia: string;

  // Organization Matrix (Step 4)
  orgDescription: string;
  audiencesServed: string[];
  audiencesServedOther: string;
  programsList: string;
  impactNumbers: string;
  testimonials: string;

  // Stage Presence (Step 5)
  engagementTypes: string[];
  engagementOther: string;
  talksWorkshops: string;
  idealAudiences: string[];
  idealAudiencesOther: string;
  speakingFees: string;
  specialPricing: string;
  mediaLinks: string;

  // Flagship Asset (Step 6)
  flagshipType: 'none' | 'book' | 'live_show' | 'course' | 'program' | 'other' | '';
  flagshipTitle: string;
  flagshipSubtitle: string;
  flagshipLaunchDate: string;
  flagshipAvailability: string;
  flagshipDescription: string;
  flagshipThemes: string;
  flagshipLinks: string;
  flagshipCollaborators: string;

  // Content Hub (Step 7)
  contentPlatform: 'none' | 'podcast' | 'youtube' | 'blog' | 'other' | '';
  contentName: string;
  contentTagline: string;
  contentPrimaryLink: string;
  contentOtherLinks: string;
  contentFlagshipPieces: string;
  presskitLinks: string;
  photoLinks: string;

  // Visual Signal (Step 8)
  hasBrandColors: boolean;
  brandColors: string;
  brandFonts: string;
  inspirationSites: string;
  keyPhrases: string;

  // Operations & Logistics (Step 9)
  bookingFlow: 'inquiry_form' | 'book_call' | 'phone_text' | 'mixed' | '';
  bookingFlowDetail: string;
  paymentProcessors: string[];
  paymentOther: string;
  donationStrategy: 'existing_nonprofit' | 'new_brand_options' | 'both' | 'not_sure' | '';
  primaryFromEmail: string;
  preferredCallTimes: string;

  // Final Notes (Step 10)
  finalNotes: string;
}

export const initialFormData: FormData = {
  // Step 1
  primaryContactName: '',
  projectEmail: '',
  projectMobile: '',
  publicEmail: '',
  assistantName: '',
  assistantEmail: '',
  assistantPhone: '',
  timeZone: '',

  // Step 2
  ownsMainDomain: '',
  domainsOwned: '',
  domainRegistrar: '',
  socialLinks: '',

  // Step 3
  oneSentenceIntro: '',
  currentTitles: '',
  shortBio: '',
  fullBio: '',
  awardsMedia: '',

  // Step 4
  orgDescription: '',
  audiencesServed: [],
  audiencesServedOther: '',
  programsList: '',
  impactNumbers: '',
  testimonials: '',

  // Step 5
  engagementTypes: [],
  engagementOther: '',
  talksWorkshops: '',
  idealAudiences: [],
  idealAudiencesOther: '',
  speakingFees: '',
  specialPricing: '',
  mediaLinks: '',

  // Step 6
  flagshipType: '',
  flagshipTitle: '',
  flagshipSubtitle: '',
  flagshipLaunchDate: '',
  flagshipAvailability: '',
  flagshipDescription: '',
  flagshipThemes: '',
  flagshipLinks: '',
  flagshipCollaborators: '',

  // Step 7
  contentPlatform: '',
  contentName: '',
  contentTagline: '',
  contentPrimaryLink: '',
  contentOtherLinks: '',
  contentFlagshipPieces: '',
  presskitLinks: '',
  photoLinks: '',

  // Step 8
  hasBrandColors: false,
  brandColors: '',
  brandFonts: '',
  inspirationSites: '',
  keyPhrases: '',

  // Step 9
  bookingFlow: '',
  bookingFlowDetail: '',
  paymentProcessors: [],
  paymentOther: '',
  donationStrategy: '',
  primaryFromEmail: '',
  preferredCallTimes: '',

  // Step 10
  finalNotes: '',
};

export interface StepConfig {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
}

export const stepConfigs: StepConfig[] = [
  { id: 1, title: 'Contact Intel', subtitle: 'Primary contact information', icon: 'user' },
  { id: 2, title: 'Digital Footprint', subtitle: 'Domains & social presence', icon: 'globe' },
  { id: 3, title: 'Identity Core', subtitle: 'Your story & credentials', icon: 'fingerprint' },
  { id: 4, title: 'Org Matrix', subtitle: 'Organization & impact', icon: 'network' },
  { id: 5, title: 'Stage Presence', subtitle: 'Speaking & engagements', icon: 'mic' },
  { id: 6, title: 'Flagship Asset', subtitle: 'Books, courses & products', icon: 'star' },
  { id: 7, title: 'Content Hub', subtitle: 'Media & content platforms', icon: 'play' },
  { id: 8, title: 'Visual Signal', subtitle: 'Brand aesthetics', icon: 'palette' },
  { id: 9, title: 'Ops & Logistics', subtitle: 'Booking & payments', icon: 'settings' },
  { id: 10, title: 'Final Transmission', subtitle: 'Additional notes', icon: 'send' },
];

export interface ValidationErrors {
  [key: string]: string;
}
