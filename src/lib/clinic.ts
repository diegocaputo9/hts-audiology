import { publicAsset } from './public-asset';

export const clinic = {
  name: 'Hearing & Tinnitus Solutions',
  phone: '(970) 444 2314',
  phoneHref: 'tel:+19704442314',
  // Diego asked for the texting wording before the line was switched on. Ask him if texting works before launch.
  smsHref: 'sms:+19704442314',
  email: 'vikkij@htsaudiology.com',
  address: '2343A Eagle Drive',
  city: 'Pagosa Springs, CO 81147',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=2343A+Eagle+Drive+Pagosa+Springs+CO+81147',
  // The clinic's public CounselEAR request page, also used by its current website.
  scheduler: 'https://www.hearinghealthportal.com/scheduling/schedule.aspx?key=103659-6479',
  schedulerEmbed: 'https://www.hearinghealthportal.com/scheduling/schedule.aspx?key=103659-6479&embed=true',
  screening: 'https://www.shoeboxonline.com/hursthearing/',
  socials: { facebook: 'https://www.facebook.com/htsaudiology/', instagram: 'https://www.instagram.com/hts_audiology/' },
  googleBusiness: 'https://share.google/HoPhoRzbIrXpUcseP',
  // Published builds read these from Google (scripts/google-rating.mjs). The saved numbers, last read from
  // the public listing on December 31, 2026, show when Google is not connected or does not answer.
  googleReviewSnapshot: process.env.NEXT_PUBLIC_GOOGLE_COUNT
    ? { rating: process.env.NEXT_PUBLIC_GOOGLE_RATING || '5.0', count: Number(process.env.NEXT_PUBLIC_GOOGLE_COUNT), asOf: process.env.NEXT_PUBLIC_GOOGLE_AS_OF || '' }
    : { rating: '5.0', count: 250, asOf: 'December 2026' },
};

export const nearbyTowns = ['Bayfield', 'South Fork', 'Del Norte', 'Creede', 'Monte Vista', 'Alamosa', 'Dulce', 'Chama'];

/** The first button on each care page, from the clinic's review list of December 29, 2026. */
export const careButton = { hearing: 'Book a hearing exam', tinnitus: 'Book a tinnitus evaluation', cognition: 'Book a hearing exam' } as const;

/** Approved word for word by Dr. Melton, December 29, 2026. */
export const suddenLossWarning = 'If your hearing dropped suddenly, over hours or a few days, don’t wait for an appointment and don’t assume it’s wax. Get medical care the same day.';

// No prices anywhere on the site: they are discussed in the office. Medicare wording follows Dr. Melton's message. Both December 31, 2026.
export const visitTypes = [
  { title: 'Hearing evaluation', summary: 'Let’s find out what you’re hearing, what you’re missing, and what will help. You’ll leave with clear answers and a plan. Bring someone you love to talk with.', details: [
    'With Medicare, you pay at your visit and Medicare reimburses you directly for covered services. We are a nonparticipating provider.',
    'We are a Medicaid provider and part of the VA Community Care Network.',
    'Most commercial plans are out of network. We give you an itemized statement to submit for possible reimbursement.',
    'If more testing is needed, we discuss any added cost with you first.',
  ] },
  { title: 'Hearing and tinnitus evaluation', summary: 'A comprehensive evaluation when ringing or other sounds are your main concern.', details: [
    'Coverage depends on your insurance plan. Call us with any questions.',
  ] },
] as const;

export const services = {
  hearing: {
    title: 'Hearing', headline: 'More of the sounds.\nMore of your life.',
    intro: 'From the first conversation to a finely tuned hearing aid, your care starts with understanding how you hear and what you want to hear better.',
    image: publicAsset('/images/melton-desk.webp'), imageSmall: publicAsset('/images/melton-desk-900.webp'), imageAlt: 'Dr. Robert Melton at his desk in the clinic',
    items: [
      ['A clearer picture of your hearing', 'A comprehensive evaluation at our Pagosa Springs clinic looks beyond a basic hearing check. Tone and speech testing, along with measures of ear health, help Dr. Melton understand your hearing and explain the next steps.'],
      ['Hearing aids that fit your everyday', 'The right technology is personal. Hearing aids are selected and programmed around your hearing, comfort, listening environments, and goals, with ongoing adjustments and support.'],
      ['Care for the details', 'Professional earwax removal, device cleanings and repairs, and custom hearing protection help you care for your ears and keep your hearing technology performing well.'],
    ],
  },
  tinnitus: {
    title: 'Tinnitus', headline: 'Less distraction.\nMore room for you.',
    intro: 'Ringing, buzzing, or hissing can take up more space than you want it to. Start with someone who understands tinnitus and can help you explore a way forward.',
    image: publicAsset('/images/reception.webp'), imageSmall: publicAsset('/images/reception-900.webp'), imageAlt: 'Illustrative clinic team member helping arrange a consultation',
    items: [
      ['Start with understanding', 'A tinnitus consultation explores the sounds you notice, your hearing, and how daily life is affected. Your experience helps guide an individual management plan.'],
      ['Explore your options', 'Depending on your needs, care may include sound therapy, hearing technology, counseling approaches, Lenire® bimodal neuromodulation, or the Oto tinnitus program. Suitability is determined in consultation.'],
      ['Specialized care, close to home', 'Dr. Melton holds the Certificate Holder in Tinnitus Management credential and has training in Tinnitus Retraining Therapy. He is a certified provider of Lenire and Oto.'],
    ],
  },
  cognition: {
    title: 'Cognition', headline: 'Hearing is part of\nthe bigger picture.',
    intro: 'Listening connects sound, attention, and conversation. Understanding your hearing is a practical place to start when you want to stay engaged with the people and moments around you.',
    image: publicAsset('/images/connection.webp'), imageSmall: publicAsset('/images/connection-900.webp'), imageAlt: 'Illustrative older couple enjoying a conversation at home',
    items: [
      ['When listening takes more effort', 'Conversations can feel more demanding when speech is difficult to hear. A hearing evaluation helps identify hearing difficulties and opens a conversation about support.'],
      ['What research can tell us', 'In the ACHIEVE trial, hearing intervention did not reduce cognitive decline across the full study population. A group with higher baseline risk experienced slower decline. These results do not show that hearing aids prevent dementia.'],
      ['A connected approach', 'Talk with Dr. Melton about hearing and communication goals. Concerns about memory or thinking should also be discussed with your primary care clinician; a hearing test does not diagnose cognitive conditions.'],
    ],
  },
} as const;

export const faqs = [
  ['What can I expect at my first appointment?', 'You will discuss your hearing concerns and listening goals, have your hearing and ear health evaluated as appropriate, and review the findings with your provider. Bring a list of medications, any previous hearing tests, and your current hearing aids if you use them.'],
  ['Do I need a referral?', 'Referral and coverage requirements depend on your insurance plan. We see patients with Medicare as a nonparticipating provider, so you pay at your visit and Medicare reimburses you directly for covered services. We are a Medicaid provider and part of the VA Community Care Network. For most commercial plans we are out of network and give you an itemized statement to submit for possible reimbursement. Call us with any questions.'],
  ['Can you help with ringing in my ears?', 'Yes. Dr. Melton offers tinnitus evaluation and management, including sound therapy, hearing technology, and other options when appropriate. An appointment is the best way to explore what may suit your needs.'],
  ['Do you offer home visits or telehealth?', 'Yes. Telehealth is available for many services when clinically appropriate, and home visits can be arranged as needed in the 81147 area. Call the team to discuss which format suits you.'],
  ['Can I bring someone with me?', 'Yes, please do. A familiar voice can help during your hearing evaluation, and a partner, family member, friend, or caregiver can share useful observations and support you as you make decisions.'],
] as const;

/**
 * The clinic's own public 5 star Google reviews, read December 29, 2026: exact words, names and
 * profile pictures as posted (an initial stands in where the picture is missing or unsuitable). An ellipsis marks a cut; details about anyone's care are left out.
 * Diego asked for names and pictures. To honor a removal request, delete the entry and its picture.
 */
export type GoogleReview = { name: string; photo?: string; text: string };
export const googleReviews: GoogleReview[] = [
  { name: "Michael Rowan Heraty", photo: 'michael-rowan-heraty', text: "Knowledgeable, helpful, patient and thorough. Best Audiologist in SW Colorado, and a great staff!" },
  { name: "Ingrid Knoll", text: "Dr. Melton is kind, competent and accommodating. He has all the qualities that you want in a healthcare provider. I trust him completely." },
  { name: "Terri Pritchard", text: "Dr. Melton is a phenomenal Breath of fresh air! So personable, Yet professional…" },
  { name: "Mark C (mcgreys)", text: "…He is an excellent audiologist and I’m very glad he is in our community of Pagosa Springs…" },
  { name: "Peter Roukema", photo: 'peter-roukema', text: "I cannot recommend Dr. Robert Melton and his team highly enough…" },
  { name: "Gary Schmidt", text: "Excellent professional service with a hometown feel. Great people!" },
  { name: "Amy Dischler", photo: 'amy-dischler', text: "Dr Melton is extremely thorough, patiently explains every assessment and results, answering all questions. Highly recommended." },
  { name: "Kate Gazenko", text: "Dr. Melton is fantastic and very patient…" },
  { name: "Fabie van Cappel", text: "Dr. Melton Rob is very attentive to the need of his patients. He also really loves his professional field. Robert does not take shortcuts in his assessments." },
  { name: "Nancy Crouse", text: "Robert is very professional. He listens well, is kind…" },
  { name: "Dave Zappone", text: "…I appreciated his professionalism, approach, & one on one connection…" },
  { name: "Sandra Paradis", text: "I highly recommend Dr. Melton. He is very thorough and explains everything you need to know." },
  { name: "Robert Ashworth", photo: 'robert-ashworth', text: "Fantastic people to work with. They treat you like you want to be treated." },
  { name: "Jane DeBry", text: "I have met with Dr Melton several times, and he is great to work with…" },
  { name: "Gregg Hayward", photo: 'gregg-hayward', text: "Dr. Melton and staff are thorough and professional. Highly recommend." },
  { name: "Doug Rasmussen", text: "Great service & very knowledgeable. He looks for the right fit for you." },
  { name: "Jini Wimmer", photo: 'jini-wimmer', text: "Dr Melton is very patient, kind, and very knowledgeable about all aspects of hearing. Highly recommend" },
  { name: "Craig Edwards", text: "Dr. Melton is very thorough. He genuinely cares about your hearing health. Great guy!…" },
  { name: "Annie May Stone", text: "Dr. Melton is a true professional, respects the patients time…" },
  { name: "Bill Noel", text: "Friendly, competent and efficient provider." },
];
