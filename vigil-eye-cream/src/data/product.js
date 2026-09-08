// Real product/lifestyle photography (Unsplash — free for commercial use,
// no attribution required). Swap these for your own photography before
// launch; ImageWithFallback (see components/ImageWithFallback.jsx) will
// quietly fall back to a styled placeholder if any link ever breaks.
export const images = {
  hero: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
  product: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=80',
  texture: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=80',
}

export function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export const product = {
  name: 'Vigil Restorative Eye Cream',
  slug: 'vigil-restorative-eye-cream',
  price: 1499,
  currency: 'INR',
  freeShippingOver: 999,
  size: '15 mL',
  rating: 4.8,
  reviewCount: 1247,
  tagline: "Care for eyes that don't rest.",
  description:
    'A fast-absorbing eye cream formulated for people running on too little sleep. Caffeine and peptides target puffiness and dark circles; squalane and ceramides keep the skin barrier calm through consecutive late nights.',
  ingredients: [
    {
      name: 'Caffeine (2%)',
      benefit: 'Constricts vessels to visibly reduce puffiness within minutes.',
    },
    {
      name: 'Peptide complex',
      benefit: 'Supports collagen so fine lines soften over consistent use.',
    },
    {
      name: 'Squalane',
      benefit: 'A weightless, non-greasy layer that locks in moisture overnight.',
    },
    {
      name: 'Ceramide NP',
      benefit: 'Rebuilds the skin barrier weakened by poor sleep and screen time.',
    },
  ],
  ritual: [
    {
      time: 'Morning',
      step: 'Warm a rice-grain amount between your ring fingers and pat — never rub — from inner to outer corner.',
    },
    {
      time: 'Midday (optional)',
      step: 'Keep the tube in the fridge and roll the cool metal tip under tired eyes for an instant depuff.',
    },
    {
      time: 'Night',
      step: 'Apply after serum, before your heavier night cream, while skin is still slightly damp.',
    },
  ],
  testimonials: [
    {
      quote:
        "Three back-to-back red-eye flights and my under-eyes still looked like I'd slept. That's the whole review.",
      name: 'Priya N.',
      role: 'Verified buyer',
    },
    {
      quote:
        'I run on five hours of sleep most nights with a newborn. This is the first eye cream that actually did something in two weeks.',
      name: 'Marcus T.',
      role: 'Verified buyer',
    },
    {
      quote: "Lightweight enough for oily lids, strong enough that I stopped reaching for concealer.",
      name: 'Delphine O.',
      role: 'Verified buyer',
    },
  ],
  faqs: [
    {
      q: 'How long until I see results?',
      a: 'Most people notice less morning puffiness within the first week. Fine lines and dark circles typically improve over 2–4 weeks of nightly use.',
    },
    {
      q: 'Is it safe for sensitive or sensitive-lash eyes?',
      a: 'Yes. Vigil is fragrance-free and ophthalmologist-tested. Apply along the orbital bone rather than directly on the lash line.',
    },
    {
      q: 'Can I use it with retinol?',
      a: 'Yes — apply Vigil first to buffer the delicate eye area, then your retinol everywhere else.',
    },
  ],
}
