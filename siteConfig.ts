import heroSmilingWoman from '../assets/images/hero_smiling_woman_1796711872376.jpg';
import treatmentSmileDesign from '../assets/images/treatment_smile_design_1796711872758.jpg';
import treatmentDentalImplants from '../assets/images/treatment_dental_implants_1796711872782.jpg';
import treatmentClearAligners from '../assets/images/treatment_clear_aligners_1796711873956.jpg';
import treatmentPreventiveCare from '../assets/images/treatment_preventive_care_1796711873352.jpg';
import studioReceptionInterior from '../assets/images/studio_reception_interior_1796711874163.jpg';

export interface TreatmentItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  focusAreas: string[];
  visitSummary: string;
  designedFor: string;
}

export interface StudioFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'planning' | 'team' | 'rooms';
}

export interface JourneyMetricItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'tooth' | 'calendar' | 'users';
}

export interface TechnologyItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  variant: 'planning' | 'diagnostics' | 'comfort';
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconName: 'heart' | 'sparkles' | 'shield' | 'smile';
}

export interface TeamMemberItem {
  id: string;
  name: string;
  initials: string;
  designation: string;
  bio: string;
  focusNote: string;
  isSample: boolean;
  socials: {
    linkedin?: string;
    instagram?: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  patientName: string;
  treatmentCategory: string;
  isSample: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: 'DENTESS',
    subtitle: 'DENTAL STUDIO',
    fullName: 'DENTESS DENTAL STUDIO',
    tagline: 'Every Smile Deserves Beautiful Care.',
    footerDescription:
      'Modern dentistry, personalized attention, and thoughtful care for every smile.',
    copyrightYear: new Date().getFullYear(),
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Treatments', href: '#treatments' },
    { label: 'Technology', href: '#technology' },
    { label: 'Studio', href: '#studio' },
    { label: 'Our Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    kicker: 'PREMIUM DENTAL CARE',
    headlineLine1: 'Care made',
    headlineLine2: 'beautifully',
    headlineItalic: 'personal.',
    description:
      'Experience modern dentistry in a calm, welcoming setting. Thoughtful treatments, advanced technology, and care designed around your smile.',
    primaryCta: 'Book a Visit',
    secondaryCta: 'Explore Our Studio',
    image: heroSmilingWoman,
    imageAlt:
      'Naturally smiling adult woman in a calm sunlit setting representing DENTESS Dental Studio care',
  },
  treatmentsSection: {
    headingLead: 'Care for',
    headingItalic: 'every',
    headingTail: 'smile.',
    description:
      'Discover personalized dental treatments designed to help you smile with confidence.',
    items: [
      {
        id: 'smile-design',
        title: 'Smile Design',
        shortDescription:
          'Enhance your smile with personalized cosmetic dental treatments.',
        fullDescription:
          'Our Smile Design consultations look closely at facial harmony, tooth proportions, and natural shade so cosmetic options feel balanced, subtle, and authentically yours.',
        image: treatmentSmileDesign,
        imageAlt: 'Close-up of a natural, healthy radiant smile in soft daylight',
        focusAreas: [
          'Individualized aesthetic consultation',
          'Digital smile visualization & planning',
          'Shade and proportion assessment',
          'Thoughtful, natural-looking finishes',
        ],
        visitSummary: 'Consultation & personalized plan',
        designedFor: 'Patients exploring cosmetic harmony and smile refinement',
      },
      {
        id: 'dental-implants',
        title: 'Dental Implants',
        shortDescription:
          'Restore your smile with carefully planned implant solutions.',
        fullDescription:
          'When replacing missing teeth, careful planning is essential. Our studio focuses on detailed diagnostic imaging, clear step-by-step guidance, and comfortable restorative care.',
        image: treatmentDentalImplants,
        imageAlt: 'Precision dental implant restoration resting on warm travertine stone',
        focusAreas: [
          'Detailed diagnostic assessment',
          'Step-by-step treatment roadmap',
          'Tailored restorative crown planning',
          'Ongoing maintenance & follow-up care',
        ],
        visitSummary: 'Phased evaluation & restoration',
        designedFor: 'Patients seeking stable, long-term tooth replacement options',
      },
      {
        id: 'clear-aligners',
        title: 'Clear Aligners',
        shortDescription:
          'Discover a discreet approach to achieving a beautifully aligned smile.',
        fullDescription:
          'Clear aligners offer a comfortable, removable option for gradually guiding teeth into alignment. Every aligner journey begins with digital scans and an unhurried discussion of your goals.',
        image: treatmentClearAligners,
        imageAlt: 'Transparent clear orthodontic aligners on a smooth warm ivory surface',
        focusAreas: [
          'Digital impression & alignment preview',
          'Removable, low-profile clear trays',
          'Scheduled comfort & progress check-ins',
          'Post-alignment retention guidance',
        ],
        visitSummary: 'Digital scan & guided progress visits',
        designedFor: 'Adults and teens preferring a discreet orthodontic option',
      },
      {
        id: 'preventive-care',
        title: 'Preventive Care',
        shortDescription:
          'Maintain your oral health with regular checkups and preventive care.',
        fullDescription:
          'Lasting oral wellness starts with attentive, gentle routine care. We pair thorough examinations and cleanings with practical, judgment-free guidance tailored to your daily routine.',
        image: treatmentPreventiveCare,
        imageAlt: 'Polished stainless steel dental mirror and examination instruments on travertine tray',
        focusAreas: [
          'Comprehensive oral health checkups',
          'Gentle professional hygiene sessions',
          'Gum health & enamel evaluation',
          'Personalized home-care recommendations',
        ],
        visitSummary: 'Routine calm checkups & hygiene',
        designedFor: 'Everyone building consistent long-term oral health',
      },
    ] as TreatmentItem[],
  },
  studioSection: {
    headingLine1: 'A calmer',
    headingLine2: 'kind of clinic.',
    image: studioReceptionInterior,
    imageAlt:
      'DENTESS Dental Studio reception lounge with deep teal wall, travertine desk, indoor olive trees, and warm daylight',
    features: [
      {
        id: 'digital-planning',
        title: 'Digital Planning',
        description: 'Modern digital tools for thoughtful treatment planning.',
        icon: 'planning',
      },
      {
        id: 'dedicated-team',
        title: 'Dedicated Team',
        description: 'Personal attention from a welcoming dental care team.',
        icon: 'team',
      },
      {
        id: 'quiet-rooms',
        title: 'Quiet Treatment Rooms',
        description: 'Comfortable surroundings designed to make your visit relaxing.',
        icon: 'rooms',
      },
    ] as StudioFeatureItem[],
    journeyStrip: {
      ctaLabel: 'Plan Your Visit',
      items: [
        {
          id: 'paths',
          title: '4 Treatment Paths',
          subtitle: 'Personalized dental solutions',
          icon: 'tooth',
        },
        {
          id: 'stages',
          title: '3 Visit Stages',
          subtitle: 'Simple and guided appointments',
          icon: 'calendar',
        },
        {
          id: 'team',
          title: '1 Care Team',
          subtitle: 'Dedicated personal attention',
          icon: 'users',
        },
      ] as JourneyMetricItem[],
    },
  },
  technologySection: {
    kicker: 'MODERN DENTISTRY',
    heading: 'Precision meets thoughtful care.',
    description:
      'Modern technology helps us plan your dental experience with greater attention to detail.',
    items: [
      {
        id: 'digital-smile-planning',
        title: 'Digital Smile Planning',
        description:
          'Explore personalized treatment planning with modern digital tools.',
        detail: 'Visual proportion mapping and transparent consultation previews.',
        variant: 'planning',
      },
      {
        id: 'advanced-diagnostics',
        title: 'Advanced Diagnostics',
        description:
          'Modern diagnostic technology supports informed dental care.',
        detail: 'Detailed digital imaging to guide clear, unhurried conversations.',
        variant: 'diagnostics',
      },
      {
        id: 'comfortable-dentistry',
        title: 'Comfortable Dentistry',
        description:
          'A thoughtfully designed environment focused on patient comfort.',
        detail: 'Acoustic calm, warm daylight, and gentle ergonomic pacing.',
        variant: 'comfort',
      },
    ] as TechnologyItem[],
  },
  whyChoose: {
    heading: 'Your smile deserves thoughtful care.',
    description:
      'Every detail matters when it comes to your dental experience.',
    items: [
      {
        number: '01',
        title: 'Personalized Attention',
        description: 'Care and treatment planning focused on individual needs.',
        iconName: 'heart',
      },
      {
        number: '02',
        title: 'Modern Environment',
        description: 'A clean, welcoming, and thoughtfully designed studio.',
        iconName: 'sparkles',
      },
      {
        number: '03',
        title: 'Professional Care',
        description: 'A dedicated team focused on patient comfort and care.',
        iconName: 'shield',
      },
      {
        number: '04',
        title: 'Patient Experience',
        description:
          'Clear communication and a comfortable visit from beginning to end.',
        iconName: 'smile',
      },
    ] as WhyChooseItem[],
  },
  teamSection: {
    heading: 'Meet the people behind your smile.',
    description:
      'Get to know the team dedicated to making your dental experience comfortable.',
    // EDITABLE DEMO CONTENT: Replace sample dentist names, roles, biographies, and links
    // with your verified clinical team details before publishing live.
    demoNotice:
      'Sample team profiles shown below — update with your verified practitioners prior to launch.',
    members: [
      {
        id: 'team-sample-1',
        name: 'Dr. Sample Name',
        initials: 'SN',
        designation: 'Lead Aesthetic & Restorative Dentist (Sample)',
        bio: 'Dedicated to unhurried consultations, clear communication, and tailored smile design in a calm studio setting.',
        focusNote: 'Sample Profile · Smile Design & Restorative Care',
        isSample: true,
        socials: {
          linkedin: '#contact',
          instagram: '#contact',
        },
      },
      {
        id: 'team-sample-2',
        name: 'Dr. Sample Name',
        initials: 'CL',
        designation: 'Implant & Restorative Clinician (Sample)',
        bio: 'Focused on careful diagnostic planning and gentle, step-by-step restorative visits designed around patient comfort.',
        focusNote: 'Sample Profile · Implant Planning & Prosthodontics',
        isSample: true,
        socials: {
          linkedin: '#contact',
          instagram: '#contact',
        },
      },
      {
        id: 'team-sample-3',
        name: 'Dr. Sample Name',
        initials: 'AR',
        designation: 'Preventive & Aligner Specialist (Sample)',
        bio: 'Committed to thoughtful preventive checkups and discreet aligner journeys that fit smoothly into everyday life.',
        focusNote: 'Sample Profile · Clear Aligners & Preventive Care',
        isSample: true,
        socials: {
          linkedin: '#contact',
          instagram: '#contact',
        },
      },
    ] as TeamMemberItem[],
  },
  testimonialsSection: {
    heading: 'Smiles speak for themselves.',
    // DEMO TESTIMONIALS: Replace with verified patient feedback and consent prior to going live.
    items: [
      {
        id: 'testimonial-sample-1',
        quote: 'The team made my visit feel comfortable and welcoming.',
        patientName: 'Sample Patient Name',
        treatmentCategory: 'Sample Feedback · Smile Design',
        isSample: true,
      },
      {
        id: 'testimonial-sample-2',
        quote: 'Beautiful environment and a very professional experience.',
        patientName: 'Sample Patient Name',
        treatmentCategory: 'Sample Feedback · Preventive Care',
        isSample: true,
      },
      {
        id: 'testimonial-sample-3',
        quote:
          'I really appreciated the attention and care throughout my visit.',
        patientName: 'Sample Patient Name',
        treatmentCategory: 'Sample Feedback · Clear Aligners',
        isSample: true,
      },
    ] as TestimonialItem[],
  },
  booking: {
    heading: "Let's plan your next visit.",
    description:
      'Take the first step towards a healthier smile. Our team is here to help you arrange your appointment.',
    treatmentOptions: [
      'Smile Design',
      'Dental Implants',
      'Clear Aligners',
      'Preventive Care',
      'Teeth Whitening',
      'General Consultation',
    ],
    timeOptions: [
      'Morning (9:00 AM – 12:00 PM)',
      'Midday (12:00 PM – 2:30 PM)',
      'Afternoon (2:30 PM – 5:00 PM)',
      'Late Afternoon (5:00 PM – 6:30 PM)',
    ],
  },
  faqSection: {
    heading: 'Everything you need to know.',
    items: [
      {
        id: 'faq-1',
        question: 'How can I book an appointment?',
        answer:
          'You can request an appointment directly through our online booking form above by choosing your preferred treatment, date, and time window. Once our studio coordinator receives your request, we will follow up to confirm an exact slot—or you can message us directly via WhatsApp.',
      },
      {
        id: 'faq-2',
        question: 'What happens during my first visit?',
        answer:
          'Your first visit begins with a calm welcome in our reception lounge, followed by an unhurried conversation about your comfort preferences and smile goals. Depending on your needs, your dentist will carry out a gentle examination and discuss clear, personalized next steps before any treatment begins.',
      },
      {
        id: 'faq-3',
        question: 'What dental treatments are available?',
        answer:
          'DENTESS Dental Studio offers Smile Design, Dental Implants, Clear Aligners, Preventive Care, Teeth Whitening, and General Consultations. Every care plan is tailored around your individual oral health and aesthetic goals.',
      },
      {
        id: 'faq-4',
        question: 'How can I prepare for my appointment?',
        answer:
          'We recommend arriving a few minutes early so you can settle in comfortably, bringing a list of any current medications or recent dental records if available, and sharing any questions or sensitivities you would like our team to keep in mind.',
      },
      {
        id: 'faq-5',
        question: 'How long does a dental consultation take?',
        answer:
          'Most initial consultations last between 30 and 60 minutes, allowing ample time for examination, digital planning review, and answering all of your questions without feeling rushed. Exact appointment length varies by treatment type.',
      },
      {
        id: 'faq-6',
        question: 'How can I contact the clinic?',
        answer:
          'You can reach our care desk by phone, email, WhatsApp, or through the appointment request form on this page during studio hours. All clinic contact details are listed in the booking section and footer below.',
      },
    ] as FaqItem[],
  },
  finalCta: {
    heading: 'Your smile deserves the best care.',
    description: 'Discover a more personal approach to modern dentistry.',
    primaryCta: 'Book Your Visit',
    secondaryCta: 'Contact DENTESS',
  },
  contact: {
    // CONFIGURABLE CLINIC WHATSAPP & CONTACT DETAILS:
    // Set VITE_WHATSAPP_NUMBER in your environment or edit the fallback number below
    // using international format without "+" or spaces (e.g. "15550148920").
    whatsappNumber:
      (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
      '15550148920',
    whatsappDefaultText:
      'Hello DENTESS Dental Studio, I would like to request an appointment.',
    phone: '+1 (555) 014-8920 (Sample)',
    email: 'care@dentess-studio.example',
    address: 'Suite 204, Wellness Pavilion, Sample Street (Editable Address)',
    hours: 'Mon – Sat · 9:00 AM – 6:30 PM (Sample Hours)',
  },
  social: [
    { label: 'Instagram', href: '#contact', key: 'instagram' },
    { label: 'LinkedIn', href: '#contact', key: 'linkedin' },
  ],
};
