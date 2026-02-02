export type Language = 'pl' | 'en';

export interface Cta {
  label: string;
  target: string;
}

export interface ServiceItem {
  name: string;
  duration: string;
  price: string;
}

export interface ServiceCategory {
  name: string;
  items: ServiceItem[];
}

export interface PackageItem {
  name: string;
  visits: string;
  price: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface ReviewItem {
  name: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  addressLabel: string;
  address: string;
  phoneLabel: string;
  phone: string;
  emailLabel: string;
  email: string;
  hoursLabel: string;
  hours: string;
  formTitle: string;
  formDescription: string;
  submittedNote: string;
  placeholders: {
    name: string;
    email: string;
    message: string;
    submit: string;
  };
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  footerNote: string;
  nav: { id: string; label: string; route?: string }[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctas: Cta[];
    note: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  services: {
    title: string;
    subtitle: string;
    categories: ServiceCategory[];
  };
  packages: {
    title: string;
    subtitle: string;
    items: PackageItem[];
    ctaLabel: string;
  };
  team: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  reviews: {
    title: string;
    subtitle: string;
    items: ReviewItem[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    info: ContactInfo;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  pl: {
    meta: {
      title: 'Lumière Studio Kosmetologii | Warszawa',
      description:
        'Minimalistyczne studio kosmetologii w centrum Warszawy. Indywidualne terapie, nowoczesne technologie, naturalny efekt.',
    },
    footerNote: 'Subtelna pielęgnacja, pewny efekt.',
    nav: [
      { id: 'hero', label: 'Start' },
      { id: 'about', label: 'O nas' },
      { id: 'services', label: 'Zabiegi' },
      { id: 'packages', label: 'Pakiety' },
      { id: 'team', label: 'Zespół' },
      { id: 'reviews', label: 'Opinie' },
      { id: 'faq', label: 'FAQ' },
      { id: 'contact', label: 'Kontakt' },
      { id: 'appointment', label: 'Rezerwacja', route: '/appointment' },
    ],
    hero: {
      eyebrow: 'Kosmetologia premium · Warszawa',
      title: 'Lumière Studio Kosmetologii',
      subtitle: 'Naturalne piękno. Profesjonalna pielęgnacja.',
      ctas: [
        { label: 'Umów wizytę', target: '/appointment' },
        { label: 'Poznaj ofertę', target: '#services' },
      ],
      note: 'Autorskie protokoły, widoczne rezultaty i pełen komfort w sercu Warszawy.',
    },
    about: {
      title: 'Studio stworzone dla świadomej pielęgnacji',
      paragraphs: [
        'Łączymy medyczną wiedzę, nowoczesne urządzenia i indywidualne podejście. Każdy plan zabiegowy powstaje po dokładnej konsultacji i analizie skóry.',
        'Dbamy o komfort i bezpieczeństwo – pracujemy wyłącznie na sprawdzonych technologiach i markach klasy premium. Subtelny, naturalny efekt jest dla nas priorytetem.',
      ],
    },
    services: {
      title: 'Zabiegi skrojone na miarę',
      subtitle: 'Precyzyjne protokoły, staranna pielęgnacja i widoczne rezultaty.',
      categories: [
        {
          name: 'Zabiegi na twarz',
          items: [
            { name: 'Oczyszczanie wodorowe', duration: '60 min', price: '280 zł' },
            { name: 'Terapia kwasami', duration: '50 min', price: '320 zł' },
            { name: 'Mezoterapia bezigłowa', duration: '45 min', price: '350 zł' },
          ],
        },
        {
          name: 'Zabiegi na ciało',
          items: [
            { name: 'Endermologia LPG', duration: '45 min', price: '260 zł' },
            { name: 'Fala uderzeniowa', duration: '40 min', price: '230 zł' },
            { name: 'Masaż modelujący', duration: '55 min', price: '290 zł' },
          ],
        },
        {
          name: 'Oprawa oka',
          items: [
            { name: 'Laminacja rzęs', duration: '55 min', price: '210 zł' },
            { name: 'Brow lift & shape', duration: '45 min', price: '190 zł' },
            { name: 'Henna pudrowa', duration: '40 min', price: '150 zł' },
          ],
        },
      ],
    },
    packages: {
      title: 'Pakiety kuracyjne',
      subtitle: 'Spójne serie wizyt, które prowadzą skórę do stabilnej formy.',
      ctaLabel: 'Zarezerwuj',
      items: [
        {
          name: 'Glow',
          visits: '3 wizyty',
          price: '650 zł',
          description: 'Kompleksowe odświeżenie: oczyszczanie, infuzja aktywna, masaż rozświetlający.',
        },
        {
          name: 'Anti-Aging',
          visits: '5 wizyt',
          price: '1500 zł',
          description: 'Zaawansowana pielęgnacja przeciwstarzeniowa z kwasami, światłem LED i masażem liftingującym.',
        },
        {
          name: 'Body Shape',
          visits: '6 wizyt',
          price: '1100 zł',
          description: 'Modelowanie sylwetki: endermologia, fala uderzeniowa i drenaż dla widocznego wygładzenia.',
        },
      ],
    },
    team: {
      title: 'Zespół',
      subtitle: 'Doświadczenie, certyfikaty i uważność na detal.',
      members: [
        {
          name: 'Anna Kowalczyk',
          role: 'kosmetolog, właściciel',
          bio: 'Specjalizuje się w terapiach łączonych i nowoczesnych technologiach anti-aging. Autorka planów kuracyjnych Lumière.',
        },
        {
          name: 'Marta Zielińska',
          role: 'kosmetolog',
          bio: 'Prowadzi zabiegi pielęgnacyjne twarzy i ciała, znana z delikatnego podejścia i precyzyjnej diagnostyki skóry.',
        },
      ],
    },
    reviews: {
      title: 'Opinie klientek',
      subtitle: 'Autentyczne doświadczenia z naszego gabinetu.',
      items: [
        { name: 'Karolina', rating: 5, text: 'Najlepsze oczyszczanie, zero podrażnień, a efekt glow utrzymuje się tygodniami.' },
        { name: 'Ewa', rating: 4.8, text: 'Indywidualny plan anti-aging, świetne tempo pracy i bardzo eleganckie miejsce.' },
        { name: 'Zuzanna', rating: 5, text: 'Laminacja rzęs w Lumière to perfekcja. Naturalny efekt i długotrwały rezultat.' },
        { name: 'Magda', rating: 4.9, text: 'Pakiet Body Shape przyniósł realne wygładzenie. Komfortowo, profesjonalnie, z troską.' },
      ],
    },
    faq: {
      title: 'FAQ',
      subtitle: 'Najczęstsze pytania o wizytę i pielęgnację.',
      items: [
        {
          question: 'Jak przygotować się do pierwszej wizyty?',
          answer: 'Wystarczy przyjść bez makijażu. Na miejscu wykonamy konsultację i analizę skóry, aby dobrać zabieg.',
        },
        {
          question: 'Czy zabiegi są bezpieczne dla skóry wrażliwej?',
          answer: 'Tak, pracujemy na urządzeniach z certyfikatami medycznymi i dobieramy protokoły do wrażliwości skóry.',
        },
        {
          question: 'Czy mogę kupić pakiety w formie vouchera?',
          answer: 'Tak, przygotowujemy eleganckie vouchery prezentowe w wersji papierowej lub cyfrowej.',
        },
        {
          question: 'Jak długo utrzymują się efekty?',
          answer: 'Efekt zależy od rodzaju zabiegu i pielęgnacji domowej. Po wizycie otrzymasz zalecenia, które wydłużają rezultaty.',
        },
      ],
    },
    contact: {
      title: 'Kontakt i rezerwacje',
      subtitle: 'Jesteśmy w centrum Warszawy, kilka minut od metra Świętokrzyska.',
      info: {
        addressLabel: 'Adres',
        address: 'ul. Jasna 14, 00-041 Warszawa',
        phoneLabel: 'Telefon',
        phone: '+48 600 123 456',
        emailLabel: 'E-mail',
        email: 'hello@lumierestudio.pl',
        hoursLabel: 'Godziny otwarcia',
        hours: 'Pon – Pt: 9:00 – 20:00 · Sob: 10:00 – 16:00',
        formTitle: 'Napisz do nas',
        formDescription: 'Zostaw wiadomość – wrócimy z potwierdzeniem terminu.',
        submittedNote: 'Wiadomość wysłana (podgląd).',
        placeholders: {
          name: 'Imię i nazwisko',
          email: 'Adres e-mail',
          message: 'Wiadomość / preferowany termin',
          submit: 'Wyślij wiadomość',
        },
      },
    },
  },
  en: {
    meta: {
      title: 'Lumière Aesthetics Studio | Warsaw',
      description:
        'Minimalist aesthetic studio in the heart of Warsaw. Tailored treatments, modern technology, naturally radiant results.',
    },
    footerNote: 'Subtle care, confident results.',
    nav: [
      { id: 'hero', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'services', label: 'Treatments' },
      { id: 'packages', label: 'Packages' },
      { id: 'team', label: 'Team' },
      { id: 'reviews', label: 'Reviews' },
      { id: 'faq', label: 'FAQ' },
      { id: 'contact', label: 'Contact' },
      { id: 'appointment', label: 'Book', route: '/appointment' },
    ],
    hero: {
      eyebrow: 'Premium aesthetics · Warsaw',
      title: 'Lumière Aesthetics Studio',
      subtitle: 'Natural beauty. Professional care.',
      ctas: [
        { label: 'Book an appointment', target: '/appointment' },
        { label: 'See treatments', target: '#services' },
      ],
      note: 'Signature protocols, visible results, and calm atmosphere in central Warsaw.',
    },
    about: {
      title: 'A studio for conscious skincare',
      paragraphs: [
        'We combine clinical knowledge, advanced devices, and a truly individual approach. Every treatment plan follows a detailed consultation and skin analysis.',
        'Comfort and safety are paramount — we work with certified technologies and premium brands. The finish is subtle, refined, and always natural.',
      ],
    },
    services: {
      title: 'Tailored treatments',
      subtitle: 'Precise protocols, meticulous care, visible impact.',
      categories: [
        {
          name: 'Facial treatments',
          items: [
            { name: 'Hydrogen cleansing', duration: '60 min', price: '280 PLN' },
            { name: 'Acid therapy', duration: '50 min', price: '320 PLN' },
            { name: 'Needle-free mesotherapy', duration: '45 min', price: '350 PLN' },
          ],
        },
        {
          name: 'Body treatments',
          items: [
            { name: 'Endermologie LPG', duration: '45 min', price: '260 PLN' },
            { name: 'Acoustic wave therapy', duration: '40 min', price: '230 PLN' },
            { name: 'Body contour massage', duration: '55 min', price: '290 PLN' },
          ],
        },
        {
          name: 'Eye styling',
          items: [
            { name: 'Lash lift', duration: '55 min', price: '210 PLN' },
            { name: 'Brow lift & shape', duration: '45 min', price: '190 PLN' },
            { name: 'Powder henna', duration: '40 min', price: '150 PLN' },
          ],
        },
      ],
    },
    packages: {
      title: 'Curated packages',
      subtitle: 'Cohesive series that guide the skin toward lasting balance.',
      ctaLabel: 'Book now',
      items: [
        {
          name: 'Glow',
          visits: '3 visits',
          price: '650 PLN',
          description: 'Complete refresh: deep cleanse, active infusion, and radiance massage.',
        },
        {
          name: 'Anti-Aging',
          visits: '5 visits',
          price: '1500 PLN',
          description: 'Advanced rejuvenation with acids, LED light, and sculpting massage.',
        },
        {
          name: 'Body Shape',
          visits: '6 visits',
          price: '1100 PLN',
          description: 'Body contour focus: endermologie, acoustic wave, and drainage for smoother lines.',
        },
      ],
    },
    team: {
      title: 'Team',
      subtitle: 'Certified expertise with attention to every detail.',
      members: [
        {
          name: 'Anna Kowalczyk',
          role: 'esthetician, founder',
          bio: 'Specialist in combined therapies and modern anti-aging tech. Creator of Lumière signature plans.',
        },
        {
          name: 'Marta Zielińska',
          role: 'esthetician',
          bio: 'Leads facial and body rituals, appreciated for her gentle touch and precise diagnostics.',
        },
      ],
    },
    reviews: {
      title: 'Client reviews',
      subtitle: 'Real experiences from our studio.',
      items: [
        { name: 'Caroline', rating: 5, text: 'The best cleansing I have had. No irritation and a glow that stays.' },
        { name: 'Eva', rating: 4.8, text: 'A tailored anti-aging plan, impeccable pace, and a beautifully calm space.' },
        { name: 'Susan', rating: 5, text: 'Lash lift perfection — natural, lifted, and long lasting.' },
        { name: 'Maggie', rating: 4.9, text: 'Body Shape series delivered real smoothing. Comfortable, professional, caring.' },
      ],
    },
    faq: {
      title: 'FAQ',
      subtitle: 'Most common questions about visits and care.',
      items: [
        {
          question: 'How should I prepare for the first visit?',
          answer: 'Simply arrive without makeup. We perform a consultation and skin analysis to choose the right protocol.',
        },
        {
          question: 'Are the treatments safe for sensitive skin?',
          answer: 'Yes. We use medically certified devices and tailor the protocol to your skin sensitivity.',
        },
        {
          question: 'Can I buy packages as a gift voucher?',
          answer: 'Absolutely. We prepare elegant gift vouchers in paper or digital form.',
        },
        {
          question: 'How long do the results last?',
          answer: 'It depends on the treatment type and home care. You will receive guidance to extend the results.',
        },
      ],
    },
    contact: {
      title: 'Contact & bookings',
      subtitle: 'Located in central Warsaw, minutes from Świętokrzyska metro.',
      info: {
        addressLabel: 'Address',
        address: 'ul. Jasna 14, 00-041 Warszawa',
        phoneLabel: 'Phone',
        phone: '+48 600 123 456',
        emailLabel: 'Email',
        email: 'hello@lumierestudio.pl',
        hoursLabel: 'Opening hours',
        hours: 'Mon – Fri: 9:00 – 20:00 · Sat: 10:00 – 16:00',
        formTitle: 'Write to us',
        formDescription: 'Leave a message — we will confirm the appointment shortly.',
        submittedNote: 'Message sent (preview).',
        placeholders: {
          name: 'Full name',
          email: 'Email address',
          message: 'Message / preferred time',
          submit: 'Send message',
        },
      },
    },
  },
};
