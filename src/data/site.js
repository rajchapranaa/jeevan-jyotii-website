// ───────────────────────────────────────────────────────────
// CENTRAL CONTENT FILE – edit here, no need to touch components
// ───────────────────────────────────────────────────────────

export const site = {
  name: "Jeevan Jyotii Foundation",
  nameHi: "जीवन ज्योति फाउंडेशन",
  tagline: "Nasha Mukti Kendra, Meerut",
  taglineHi: "नशा मुक्ति केंद्र, मेरठ",
  logo: "/logo.jpg",
  phone: { display: "+91 81929 29209", tel: "+918192929209" },
  helpline2: { display: "+91 81929 29209", tel: "+918192929209" },
  whatsapp: { number: "918192929209", message: "Hello, I would like to speak with a counsellor." },
  email: "sunitjeevanjyoti@gmail.com",
  address: {
    full: "Rapid Pillar No. 1373, Mohiuddinpur Sugar Mill, Near Indian Petrol Pump, Meerut, Uttar Pradesh 250205",
  },
  helplineNote: "24×7 Free Helpline · Confidential De-Addiction & Rehabilitation Care",
  helplineNoteHi: "24×7 निःशुल्क हेल्पलाइन · गोपनीय नशा मुक्ति एवं पुनर्वास सेवा",
  contactEndpoint: "",
  socials: [
    { label: "Facebook", icon: "facebook", url: "" },
    { label: "Instagram", icon: "instagram", url: "" },
    { label: "YouTube", icon: "youtube", url: "" },
  ],
};

export const telHref = `tel:${site.phone.tel}`;
export const whatsappHref = (msg = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.address.full)}&output=embed`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.full)}`;

export const nav = [
  { label: "Home", labelHi: "होम", to: "/" },
  { label: "About Us", labelHi: "हमारे बारे में", to: "/#about" },
  { label: "Our Treatment", labelHi: "हमारा उपचार", to: "/#programs" },
  { label: "Facilities", labelHi: "सुविधाएँ", to: "/#facilities" },
  { label: "FAQ", labelHi: "सामान्य प्रश्न", to: "/#faq" },
  { label: "Contact Us", labelHi: "संपर्क करें", to: "/#contact" },
];

// Dynamically loaded images with shimmer skeleton & graceful fallback
export const images = {
  hero: "/hero-bg.jpg",
  about: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
  facilities: [
    "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80",
  ],
  gallery: [
    { src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80", alt: "Peaceful meditation and garden space" },
    { src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80", alt: "Comfortable air-conditioned resident room" },
    { src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80", alt: "One-on-one counselling room" },
    { src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80", alt: "Daily yoga and wellness hall" },
    { src: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80", alt: "Hygienic nutritious dining area" },
    { src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80", alt: "24x7 medical & psychiatric care unit" },
    { src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", alt: "Clean reception and family waiting area" },
    { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", alt: "Calm outdoor greenery for recovery" },
  ],
};

export const hero = {
  eyebrow: "De-Addiction & Rehabilitation Centre · Meerut, UP",
  eyebrowHi: "नशा मुक्ति एवं पुनर्वास केंद्र · मेरठ, उत्तर प्रदेश",
  title: "Nasha Mukti Kendra in Meerut — Jeevan Jyotii Foundation",
  titleHi: "नशा मुक्ति केंद्र, मेरठ — जीवन ज्योति फाउंडेशन",
  subtitle: "Recovery begins with one honest conversation.",
  subtitleHi: "स्वस्थ जीवन की शुरुआत एक ईमानदार बातचीत से होती है।",
  text: "Jeevan Jyotii Foundation is a confidential drug and alcohol rehabilitation centre in Meerut offering medically supervised detox, psychiatric care, counselling and family support.",
  textHi: "जीवन ज्योति फाउंडेशन मेरठ में एक गोपनीय नशा मुक्ति और पुनर्वास केंद्र है, जो चिकित्सकीय देखरेख, परामर्श और पारिवारिक सहयोग प्रदान करता है।",
  trust: ["Free consultation", "100% confidential", "24×7 helpline", "Medical & counselling team"],
  trustHi: ["निःशुल्क परामर्श", "100% गोपनीय", "24×7 हेल्पलाइन", "मेडिकल एवं काउंसलिंग टीम"],
};

export const stats = [
  { value: "24×7", label: "Helpline Support", hi: "हेल्पलाइन सहायता", icon: "activity" },
  { value: "100%", label: "Confidential Care", hi: "पूर्ण गोपनीयता", icon: "shield" },
  { value: "Free", label: "Initial Consultation", hi: "निःशुल्क परामर्श", icon: "users" },
  { value: "Medical", label: "Supervised Detox", hi: "चिकित्सकीय डिटॉक्स", icon: "stethoscope" },
  { value: "Holistic", label: "Therapy & Yoga", hi: "थेरेपी एवं योग", icon: "brain" },
  { value: "Family", label: "Counselling Support", hi: "पारिवारिक सहयोग", icon: "handshake" },
];

export const about = {
  title: "Trusted Drug & Alcohol Rehabilitation Centre in Meerut",
  titleHi: "मेरठ में विश्वसनीय शराब एवं ड्रग पुनर्वास केंद्र",
  paragraphs: [
    "Finding the right Nasha Mukti Kendra in Meerut is an important step toward a healthier, addiction-free life. Jeevan Jyotii Foundation is a dedicated de-addiction centre in Meerut helping individuals overcome alcohol, drug, tobacco and other substance dependencies through structured rehabilitation.",
    "Every person's recovery is different. Our experienced team works with personalised plans, counselling, behavioural therapy and wellness activities that look after both physical and emotional health.",
    "Family involvement matters. Counselling for families is an essential part of our approach, because recovery is easier when the people at home understand and support it.",
  ],
  mission: "To offer respectful, professional and confidential care that helps individuals and families move toward a healthier, substance-free life.",
  vision: "A community where seeking help for addiction is met with understanding, not shame.",
  trust: [
    "Confidential handling of every patient's information",
    "Personalised plans, not one-size-fits-all programmes",
    "Medical, psychiatric and counselling support under one roof",
    "Families kept informed and involved, with the patient's consent",
  ],
  whyPanelTitle: "Why Choose Us?",
  whyPanelSub: "You only need to carry your clothes and personal care items when staying at Jeevan Jyotii Foundation, Meerut.",
  whyPills: [
    "Furnished & Air-conditioned Rooms",
    "Hot & Cold Water — 24×7",
    "Hygienic Food — Veg / Non-Veg",
    "Satellite TV & Literature Room",
    "Recreational & Sports Facilities",
    "24×7 Medical & Support Staff",
  ],
  areas: {
    title: "Serving families across Delhi NCR, Western UP, Haryana & Uttarakhand",
    text: "Our centre in Meerut is easily accessible from Delhi NCR, Western UP, Haryana and Uttarakhand. Call our 24×7 helpline to discuss admission and travel.",
    places: [
      "Noida",
      "Delhi",
      "Ghaziabad",
      "Hapur",
      "Muzaffarnagar",
      "Bulandshahr",
      "Gurugram",
      "Faridabad",
      "Panipat",
      "Haridwar",
      "Roorkee",
      "Dehradun",
    ],
  },
};

export const programs = [
  { icon: "wine", title: "Alcohol Addiction Treatment", hi: "शराब की लत का इलाज", text: "Medically supervised detox and behavioural therapy ensures safe, effective recovery from alcohol dependence." },
  { icon: "pill", title: "Drug Addiction Treatment", hi: "ड्रग्स की लत का इलाज", text: "Drug rehabilitation involves medically supervised detoxification combined with long-term psychological support for complete recovery." },
  { icon: "brain", title: "Dual Diagnosis Treatment", hi: "दोहरे निदान का इलाज", text: "Many addicted people must undergo detox alongside treatment of underlying mental health conditions for lasting recovery." },
  { icon: "droplets", title: "Detox Treatment", hi: "डिटॉक्स इलाज", text: "Medically supervised process to safely eliminate substances from the body before rehabilitation begins. Essential first step." },
  { icon: "syringe", title: "Heroin Addiction Treatment", hi: "हेरोइन की लत का इलाज", text: "Heroin is an opioid drug synthesised from morphine. Our specialists use evidence-based protocols to treat dependence safely." },
  { icon: "activity", title: "Cocaine Addiction Treatment", hi: "कोकीन की लत का इलाज", text: "Cocaine addiction requires intensive psychological and medical treatment. Structured rehab tailored to stimulant dependency." },
  { icon: "leaf", title: "Marijuana Addiction Treatment", hi: "मारिजुआना की लत का इलाज", text: "Cannabis dependency affects millions. Counselling, CBT, and wellness activities combined for full, lasting recovery." },
  { icon: "flask", title: "Cough Syrup Addiction", hi: "कफ सिरप की लत का इलाज", text: "Codeine-based cough syrup abuse is common in India. Targeted detox and counselling address this specific addiction." },
  { icon: "shield", title: "Smack Addiction Treatment", hi: "स्मैक की लत का इलाज", text: "One of the most severe dependencies. Experienced psychiatrists guide patients through safe withdrawal and full rehabilitation." },
];
export const programsNote = "Treatment outcomes vary from person to person. Every plan begins with a professional assessment.";

export const process = [
  { title: "Initial Consultation", text: "A free, confidential conversation with a counsellor to understand the situation and answer your questions." },
  { title: "Assessment", text: "Medical and psychological evaluation to understand the substance used, health condition and needs." },
  { title: "Personalised Recovery Plan", text: "A plan shaped around the individual, with the team and, where appropriate, the family." },
  { title: "Treatment & Counselling", text: "Supervised detox where needed, then therapy, counselling, yoga and structured daily routines." },
  { title: "Recovery Support", text: "Ongoing guidance to build healthy habits, manage triggers and rebuild confidence." },
  { title: "Aftercare & Follow-up", text: "Continued contact after discharge, because staying well is a longer journey than treatment alone." },
];

export const facilities = [
  { title: "Comfortable Accommodation", text: "Furnished, air-conditioned rooms with daily cleaning and a clean, modern living area." },
  { title: "Peaceful Environment", text: "A calm setting with a literature room and a camping facility every 3 months for meditation." },
  { title: "Counselling & Medical Care", text: "Experienced counsellors and therapists, a panel of medical and psychiatric staff, and 24×7 support." },
  { title: "Recreation & Sports", text: "Recreational and sports facilities, plus satellite TV for downtime." },
  { title: "Nutritious Meals", text: "Hygienic vegetarian and non-vegetarian food, with fresh fruits or a shake served daily." },
  { title: "Yoga & Wellness", text: "Yoga and meditation guided by an experienced instructor as part of daily routine." },
];
export const facilityChecklist = [
  "Hot & cold water 24×7",
  "Power supply 24×7",
  "24×7 medical & support staff",
  "Daily room cleaning",
  "Literature room",
  "Only bring clothes and personal care items",
];

export const whyChoose = [
  { icon: "stethoscope", title: "Highly Qualified Specialists", text: "Psychiatrists, physiotherapists, and dedicated staff with one end goal — eradication of harmful addictions." },
  { icon: "flower", title: "Aspect of Modern Therapy Centre", text: "Program includes yoga and meditation, education, counselling, and medical care — a complete holistic approach." },
  { icon: "handshake", title: "A Place You Can Trust Blindly", text: "We are focused on changing lives. We believe we can change the odds in a person's life, nature, and behaviour." },
  { icon: "users", title: "Expert Counselling Psychologists", text: "Focused on genuine, human connection — an experienced support team that stays engaged with every single patient." },
];

export const careStandards = [
  "24×7 confidential helpline & guidance",
  "Medical & psychiatric supervision",
  "Individualised recovery & detox plans",
  "Family counselling & structured aftercare",
];

export const testimonialsConfirmed = false;
export const testimonials = [
  {
    name: "Nirmala Verma",
    location: "Firozabad, UP",
    category: "Yoga Therapy",
    text: "Yoga aur pranayaam ne meri bahu ki recovery mein itna bada fark kiya. Subah ki sessions aur meditation — sab milake ek naya insan bana diya.",
    hi: "योग और प्राणायाम ने बहू की रिकवरी में बड़ा फर्क किया। नया इंसान बन गई।",
  },
  {
    name: "Rohit Garg",
    location: "Bulandshahr, UP",
    category: "Smack Addiction",
    text: "Smack ki lat se ghar bikne ki naubat aa gayi thi. Jeevan Jyotii Foundation ke doctors ne bachaya. Aaj 2 saal complete — job bhi hai aur parivaar bhi saath hai.",
    hi: "स्मैक की लत से घर बिकने की नौबत आ गई थी। 2 साल पूरे — नौकरी भी है।",
  },
  {
    name: "Anita Kashyap",
    location: "Shahjahanpur, UP",
    category: "Dual Diagnosis",
    text: "Beta depression aur drug addiction dono se peedit tha. Yahan ke doctors ne dono ko saath treat kiya. Dual diagnosis treatment sach mein unhe wapas layi.",
    hi: "बेटा अवसाद और ड्रग लत दोनों से पीड़ित था। दोनों का एक साथ इलाज हुआ।",
  },
  {
    name: "Savita Patel",
    location: "Saharanpur, UP",
    category: "Drug Addiction",
    text: "Ghar mein ek sadasya ki lat poore ghar ko tod deti hai. Yahan ke counsellors ne isko samjha aur sahi direction mein kaam kiya. Thank you Jeevan Jyotii Foundation team.",
    hi: "घर में एक सदस्य की लत पूरे घर को तोड़ देती है। सही दिशा में काम किया।",
  },
  {
    name: "Deepak Joshi",
    location: "Rampur, UP",
    category: "Alcohol Addiction",
    text: "Maine khud call ki aur usi raat admission mila. Staff ne itni izzat se treat kiya ki mujhe sharm nahi balki himmat mili. Best decision of my life.",
    hi: "मैंने खुद कॉल की और उसी रात एडमिशन मिला। बेहतरीन फैसला था।",
  },
];

export const faqs = [
  { q: "What is a Nasha Mukti Kendra?", a: "A Nasha Mukti Kendra is a de-addiction and rehabilitation centre that helps people stop using alcohol, drugs or other substances through medical care, counselling and structured support." },
  { q: "Is the treatment confidential and private?", a: "Yes. Patient identity, medical history and treatment records are kept private. We do not contact family members or employers without the patient's written consent." },
  { q: "How does rehabilitation work?", a: "It usually begins with a consultation and assessment, followed by a personalised plan that may include supervised detox, counselling, behavioural therapy, yoga and aftercare." },
  { q: "How long does treatment take?", a: "It depends on the person, the substance and their health. The team will suggest a duration after assessment. Please call for guidance specific to your situation." },
  { q: "Can family members take part in counselling?", a: "Yes. Family counselling is part of our approach, and families are encouraged to be involved with the patient's consent." },
  { q: "Is same-day admission possible?", a: "Please call our helpline. Admission depends on assessment and availability, and the team will tell you what is possible." },
  { q: "What facilities are available?", a: "Furnished air-conditioned rooms, hygienic meals, 24×7 water and power, medical and support staff, recreation, yoga and a literature room. See the Facilities section for details." },
  { q: "What is the cost of treatment, and are female patients admitted?", a: "Costs depend on the programme and duration, and we will explain them openly during your free consultation. Please call to confirm availability for female patients." },
  { q: "How can we contact the centre?", a: "Call or WhatsApp +91 81929 29209, or use the form in the Contact section. Our helpline is available 24×7." },
];

export const contactForm = {
  addictionTypes: ["Alcohol", "Drugs", "Heroin / Smack", "Cough syrup", "Tobacco", "Not sure"],
};
