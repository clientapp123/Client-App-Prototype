/**
 * Treatment catalog — source-of-truth for products + rewards a clinic can
 * adopt when onboarding. The "IF SELECTED" flow ticks brands here and the
 * clinic's merchant config gets the matching CatalogProduct(s) + CatalogReward(s).
 *
 * Image paths point to /public/catalog/<n>.svg (the SVGs Sety supplied).
 * Some SVGs are reused across treatments (e.g. 7.svg is BOTOX product image
 * AND Coolsculpting client result #1) — that's by design from the source spec.
 *
 * Provider is currently hardcoded "Dr. Jane Doe" per spec. Once merchants
 * have real provider records, replace with a providerId reference.
 */

import type { CatalogTreatment } from "@/lib/types";

const IMG = (n: number) => `/catalog/${n}.svg`;

export const TREATMENT_CATALOG: CatalogTreatment[] = [
  // 1 ─── Hydrafacial ─────────────────────────────────────────
  {
    brandLabel: "Hydrafacial",
    product: {
      id: "hydrafacial",
      brand: "Hydrafacial",
      name: "Hydrafacial",
      isPrescription: false,
      productClass: "skin_facial",
      publicDisplayName: "Hydrafacial",
      description:
        "This revolutionary treatment deeply cleanses, exfoliates, and extracts impurities while simultaneously infusing your skin with nourishing, hydrating serums. In just one session, you'll see a noticeable improvement in fine lines, firmness, and texture, revealing a radiant, healthy glow with zero downtime. It's more than a facial; it's the future of skin health, customized just for you. Book your appointment today and discover your best skin ever.",
      durationMinutes: 45,
      tags: ["Hydration", "Pore shrinking", "Smoothness"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Signature Hydrafacial", priceAud: 180 },
          { name: "Deluxe Hydrafacial", priceAud: 240 },
          { name: "Premium Hydrafacial", priceAud: 275 },
        ],
      },
      image: "/aesthetic/2.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid direct sun exposure, tanning, and waxing on the treatment area for a minimum of three days. Arrive at your appointment with a clean, makeup-free face to ensure the best possible results.",
        after:
          "Avoid direct sun exposure and apply a broad-spectrum SPF 30+ sunscreen for the next 72 hours. Refrain from using harsh exfoliants, retinoids, and engaging in intense, sweaty workouts for at least two days.",
      },
      clientResults: [],
      requiresConsultation: false,
    },
    reward: {
      id: "reward-hydrafacial-15off",
      name: "15% Off all Hydrafacials",
      valuedAtAud: 275,
      expiresInDays: 3,
      description:
        "Unlock $15 Off all of Hydrafacial offerings: Signature, Deluxe and Premium! – This revolutionary treatment deeply cleanses, exfoliates, and extracts impurities while simultaneously infusing your skin with nourishing, hydrating serums. In just one session, you'll see a noticeable improvement in fine lines, firmness, and texture, revealing a radiant, healthy glow with zero downtime.",
      unlocksAtPoints: 200,
      convertibleToCashAud: 15,
      discountPercent: 15,
      includedProductId: "hydrafacial",
      cover: "/aesthetic/2.webp",
    },
  },

  // 2 ─── Emsculpt Neo (BTL) ──────────────────────────────────
  {
    brandLabel: "Emsculpt",
    product: {
      id: "emsculpt-neo",
      brand: "BTL",
      name: "Emsculpt Neo",
      isPrescription: false,
      productClass: "energy_device",
      publicDisplayName: "Emsculpt Neo",
      description:
        "Redefine your body and build muscle faster than ever with Emsculpt Neo. This revolutionary, non-invasive treatment simultaneously melts away stubborn fat with radiofrequency and builds 25% more muscle with advanced electromagnetic energy. In just 30 minutes, you can achieve the toned, sculpted look you've always wanted without surgery, sweat, or downtime.",
      durationMinutes: 45,
      tags: ["Belly", "Love handles", "Upper legs", "Inner thighs"],
      unitType: "Package",
      pricing: {
        kind: "variations",
        variations: [
          { name: "4 Sessions", priceAud: 3000 },
          { name: "6 Sessions", priceAud: 4200, savingsLabel: "save $300" },
          { name: "8 Sessions", priceAud: 5600, savingsLabel: "save $400" },
        ],
      },
      image: "/aesthetic/9.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Drink plenty of water the day before and the day of your treatment to ensure optimal muscle response. Do not apply any lotions, creams, or oils to the treatment area on the day of your appointment.",
        after:
          "There is no downtime; you can immediately return to your daily routine, including exercise.",
      },
      clientResults: [],
      requiresConsultation: false,
    },
    reward: {
      id: "reward-emsculpt-trial",
      name: "15min Emsculpt trial session",
      valuedAtAud: 600,
      expiresInDays: 3,
      description:
        "Unlock a free Emsculpt trial session! – Redefine your body and build muscle faster than ever with Emsculpt Neo. This revolutionary, non-invasive treatment simultaneously melts away stubborn fat with radiofrequency and builds 25% more muscle with advanced electromagnetic energy. In just 30 minutes, you can achieve the toned, sculpted look you've always wanted without surgery, sweat, or downtime. Transform your abdomen, glutes, arms, or calves and get the powerful results you deserve.",
      unlocksAtPoints: 180,
      convertibleToCashAud: 15,
      discountPercent: 100,
      includedProductId: "emsculpt-neo",
      cover: "/aesthetic/9.webp",
    },
  },

  // 3 ─── Coolsculpting ──────────────────────────────────────
  {
    brandLabel: "Coolsculpting",
    product: {
      id: "coolsculpting",
      brand: "Coolsculpting",
      name: "Coolsculpting",
      isPrescription: false,
      productClass: "energy_device",
      publicDisplayName: "Coolsculpting",
      description:
        "Freeze away stubborn fat for good with CoolSculpting. This FDA-cleared, non-surgical treatment uses controlled cooling to target and eliminate unwanted fat cells that are resistant to diet and exercise. Achieve a slimmer, more sculpted silhouette with no needles, no surgery, and no downtime.",
      durationMinutes: 45,
      tags: ["Belly", "Love Handles", "Arm flaps", "Double chin"],
      unitType: "Package",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Chin", priceAud: 700 },
          { name: "Arms", priceAud: 1200 },
          { name: "Belly", priceAud: 3200 },
          { name: "All Areas", priceAud: 4400, savingsLabel: "save $700" },
        ],
      },
      image: "/aesthetic/6.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid blood thinners like aspirin and fish oil for one week to reduce bruising. Wear loose, comfortable clothing to your appointment. Ensure the treatment area has not had recent, excessive sun exposure.",
        after:
          "You can resume all normal activities, including exercise, immediately. Gently massage the treated area daily for the first week to enhance results. Stay hydrated and be patient, as results will appear over the next 1-3 months.",
      },
      clientResults: [
        { src: IMG(7) },
        { src: IMG(8) },
        { src: IMG(9) },
        { src: IMG(10) },
      ],
      requiresConsultation: false,
    },
    reward: {
      id: "reward-coolsculpting-trial",
      name: "15min Coolsculpting trial session",
      valuedAtAud: 4000,
      expiresInDays: 3,
      description:
        "Unlock a free Coolsculpting trial session! – Freeze away stubborn fat for good with this FDA-cleared, non-surgical treatment that uses controlled cooling to target and eliminate unwanted fat cells that are resistant to diet and exercise. Achieve a slimmer, more sculpted silhouette with no needles, no surgery, and no downtime.",
      unlocksAtPoints: 190,
      convertibleToCashAud: 15,
      discountPercent: 100,
      includedProductId: "coolsculpting",
      cover: "/aesthetic/6.webp",
    },
  },

  // 4 ─── JUVÉDERM (Allergan) ───────────────────────────────
  {
    brandLabel: "Juvederm",
    product: {
      id: "juvederm",
      brand: "Allergan Aesthetics",
      name: "JUVÉDERM®",
      isPrescription: true,
      productClass: "injectables_filler",
      publicDisplayName: "Volume & Contour",
      publicDescription:
        "Restore lost volume and refine your natural contours for a refreshed, lifted look — personalised in consultation.",
      description:
        "Restore your youth and enhance your natural beauty with Juvederm. This leading collection of hyaluronic acid fillers smooths away wrinkles, restores lost volume, and sculpts your features for a refreshed, natural-looking result. Whether you want to plump your lips, lift your cheeks, or soften smile lines, Juvederm offers a customized treatment to help you look and feel your best instantly.",
      durationMinutes: 30,
      tags: ["Cheeks", "Lips", "Smile lines", "Marionette lines", "Jawline", "Chin"],
      unitType: "Syringe",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Juvederm Voluma (1ML)", priceAud: 800 },
          { name: "Juvederm Vollure (1ML)", priceAud: 700 },
          { name: "Juvederm Ultra (1ML)", priceAud: 650 },
        ],
      },
      image: "/aesthetic/4.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "For one week prior, avoid blood thinners like aspirin, ibuprofen, fish oil, and vitamin E to minimize bruising and swelling. Do not consume alcohol for at least 24 hours before your appointment. Arrive with a clean, makeup-free face.",
        after:
          "Avoid touching, rubbing, or applying pressure to the treated area for the first 24 hours. Steer clear of intense exercise, extreme heat (like saunas), and alcohol for the rest of the day. Apply a cold compress gently if you experience swelling, and sleep with your head slightly elevated tonight.",
      },
      clientResults: [{ src: IMG(11) }, { src: IMG(12) }, { src: IMG(13) }],
      requiresConsultation: true,
    },
  },

  // 5 ─── BOTOX ─────────────────────────────────────────────
  {
    brandLabel: "BOTOX / Allergan Aesthetics",
    product: {
      id: "botox",
      brand: "Allergan Aesthetics",
      name: "BOTOX® Cosmetic",
      isPrescription: true,
      productClass: "injectables_toxin",
      publicDisplayName: "Facial Rejuvenation",
      publicDescription:
        "Soften the look of fine lines and refresh tired expressions with a tailored rejuvenation plan, designed by our medical team in a private consultation.",
      description:
        "Smooth away wrinkles and refresh your look with BOTOX® Cosmetic. This #1 selling treatment is FDA-approved to temporarily reduce the appearance of moderate to severe frown lines, crow's feet, and forehead lines. In one quick, 10-minute session, you can achieve a natural, more youthful appearance with no downtime.",
      durationMinutes: 15,
      tags: ["Crow's feet", "Frown lines", "Fine lines"],
      unitType: "Unit",
      pricing: {
        kind: "bundles",
        bundles: [
          { quantity: 10, priceAud: 150 },
          { quantity: 20, priceAud: 300 },
          { quantity: 30, priceAud: 600 },
        ],
      },
      image: "/aesthetic/1.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "For one week prior, avoid blood thinners like aspirin, ibuprofen, and fish oil to prevent bruising. Do not consume alcohol for 24 hours before your appointment. Please arrive with a clean, makeup-free face.",
        after:
          "For the next four hours, do not lie down, bend over, or rub the treated areas. Avoid strenuous exercise, alcohol, and excessive heat for the rest of the day. Be patient, as results will gradually appear over the next 7-14 days.",
      },
      clientResults: [{ src: IMG(14) }, { src: IMG(15) }],
      requiresConsultation: true,
    },
  },

  // 6 ─── Galderma Alastin Gentle Cleanser ──────────────────
  {
    brandLabel: "Galderma",
    product: {
      id: "alastin-cleanser",
      brand: "Galderma",
      name: "Alastin Gentle Cleanser",
      isPrescription: false,
      productClass: "skincare_retail",
      publicDisplayName: "Alastin Gentle Cleanser",
      description:
        "A gentle foaming gel cleanser specifically designed to remove impurities and leave a clean finish.",
      tags: ["Hydration", "Texture"],
      unitType: "Vial",
      pricing: { kind: "single", priceAud: 58 },
      image: "/aesthetic/8.webp",
      instructions: {
        before:
          "Wet your face with lukewarm water, gently massage one pump of cleanser onto the skin, and rinse thoroughly. Use twice daily for clean, healthy skin.",
        after:
          "As directed by your provider, apply gently to the treated area with cool water and pat dry. Its calming formula is designed to clean sensitive, post-procedure skin without irritation.",
      },
      clientResults: [],
      requiresConsultation: false,
    },
    reward: {
      id: "reward-alastin-free",
      name: "Complimentary Alastin Cleanser",
      valuedAtAud: 58,
      expiresInDays: 3,
      description:
        "Unlock a free cleanser! – A gentle foaming gel cleanser specifically designed to remove impurities and leave a clean finish.",
      unlocksAtPoints: 650,
      convertibleToCashAud: null,
      discountPercent: 100,
      includedProductId: "alastin-cleanser",
      cover: "/aesthetic/8.webp",
    },
  },

  // 7 ─── Alma Harmony ──────────────────────────────────────
  {
    brandLabel: "Alma",
    product: {
      id: "alma-harmony",
      brand: "Alma",
      name: "Alma Harmony Non-Invasive Laser Facial",
      isPrescription: false,
      productClass: "laser",
      publicDisplayName: "Alma Harmony Laser Facial",
      description:
        "From reducing pigmentation, age spots, and sun damage to smoothing fine lines, minimising acne scars, and improving skin texture — Alma Harmony delivers customised, precision-driven results with little to no downtime. Whether you're treating your face, neck, or body, experience visible improvements after just one session and long-lasting results that keep getting better over time.",
      durationMinutes: 45,
      tags: ["Pigmentation", "Fine Lines", "Wrinkles", "Scarring"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Single Session", priceAud: 350 },
          { name: "3 Sessions", priceAud: 900 },
          { name: "5 Sessions", priceAud: 1600 },
        ],
      },
      image: "/aesthetic/3.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid sun exposure for at least two weeks prior to your treatment. If going outdoors, apply SPF 30+ sunscreen to the treatment area. Do not apply any lotions, creams, retinoids, or active skincare products to the treatment area on the day of your appointment. Arrive with clean, makeup-free skin.",
        after:
          "You may experience mild redness or warmth in the treated area, which typically subsides within a few hours. Keep your skin hydrated and moisturised, and cleanse gently with a mild, non-irritating cleanser. Avoid direct sun exposure and apply SPF 30+ sunscreen daily. You can return to your normal daily routine immediately after treatment.",
      },
      clientResults: [{ src: IMG(16) }, { src: IMG(17) }, { src: IMG(18) }],
      requiresConsultation: false,
    },
    reward: {
      id: "reward-alma-30off",
      name: "30% Off Trial Non-Invasive Laser Facial",
      valuedAtAud: 900,
      expiresInDays: 3,
      description:
        "Unlock massive 30% discount on a first session of the Alma Harmony! – From reducing pigmentation, age spots, and sun damage to smoothing fine lines, minimising acne scars, and improving skin texture — Alma Harmony delivers customised, precision-driven results with little to no downtime.",
      unlocksAtPoints: 250,
      convertibleToCashAud: null,
      discountPercent: 30,
      includedProductId: "alma-harmony",
      cover: "/aesthetic/3.webp",
    },
  },

  // 8 ─── Inmode Morpheus8 ─────────────────────────────────
  {
    brandLabel: "Inmode",
    product: {
      id: "morpheus8",
      brand: "Inmode",
      name: "Morpheus8",
      isPrescription: true,
      productClass: "energy_device",
      publicDisplayName: "Skin Tightening & Renewal",
      publicDescription:
        "Firm, smooth and renew skin texture with an advanced skin-tightening plan tailored to you in consultation.",
      description:
        "Morpheus8 is safe for all skin types and tones, and can be used to treat the face, neck, abdomen, and more. Whether you're targeting fine lines and wrinkles, acne scars, enlarged pores, skin laxity, or uneven texture, Morpheus8 delivers customised, long-lasting results that continue to improve over the following months. The result is visibly firmer, smoother, and more youthful-looking skin, without surgery or significant downtime.",
      durationMinutes: 60,
      tags: ["Fine Lines", "Wrinkles", "Skin Tightening", "Skin Texture"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Single Session", priceAud: 1200 },
          { name: "3 Sessions", priceAud: 3000 },
          { name: "5 Sessions", priceAud: 4500 },
        ],
      },
      image: "/aesthetic/9.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Do not wear makeup on the day of your treatment. Avoid sun exposure, spray tans, tanning beds, and self-tanners for at least 4 weeks prior. Stop taking blood-thinning supplements such as aspirin, ibuprofen, fish oil, and vitamin E at least one week before your appointment. Arrive with clean skin, free of any lotions, creams, or active skincare products on the treatment area.",
        after:
          "You may experience mild redness, swelling, or tiny micro-lesions in the treated area for a few days following your treatment — this is completely normal and will subside. Keep the skin clean and moisturised, and apply a broad-spectrum SPF 30+ sunscreen daily. Avoid direct sun exposure for at least one month post-treatment. Avoid hot tubs, saunas, and any heat-based treatments until the skin has fully healed.",
      },
      clientResults: [{ src: IMG(19) }, { src: IMG(20) }, { src: IMG(21) }],
      requiresConsultation: false,
    },
    // NOTE: spec heading says "+1 Reward" but no reward body — defer until Sety supplies one.
  },

  // 9 ─── Cutera Xeo ─────────────────────────────────────
  {
    brandLabel: "Cutera",
    product: {
      id: "cutera-xeo",
      brand: "Cutera",
      name: "Cutera Xeo®",
      isPrescription: false,
      productClass: "laser",
      publicDisplayName: "Cutera Xeo Laser",
      description:
        "The Cutera Xeo® is a customisable, multi-application laser and light-based platform FDA-cleared for over 130 indications. Using advanced 1064 nm Nd:YAG laser and IPL technology, it targets vascular lesions, pigmentation, unwanted hair, acne, and wrinkles — all in one system. Suitable for all skin types, with little to no downtime.",
      durationMinutes: 45,
      tags: ["Fine Lines", "Wrinkles", "Acne", "Sun Damage", "Scar Reduction"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Single Session", priceAud: 200 },
          { name: "4 Sessions", priceAud: 750 },
          { name: "6 Sessions", priceAud: 1375 },
        ],
      },
      image: "/aesthetic/4.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid sun exposure, tanning, and skin irritants for 4 weeks prior. Do not wear makeup on the day of your appointment. Avoid waxing or depilatory treatments 1–2 weeks before your session.",
        after:
          "Apply SPF 30+ sunscreen daily and avoid direct sun exposure. Avoid heat sources (hot tubs, saunas) for 1–2 days. Skip active skincare products (retinol, acids) for a few days post-treatment.",
      },
      clientResults: [{ src: IMG(22) }, { src: IMG(23) }, { src: IMG(24) }],
      requiresConsultation: false,
    },
    // NOTE: spec heading says "+1 Reward" but no reward body — defer until Sety supplies one.
  },

  // 10 ─── BTL Emface ──────────────────────────────────────
  {
    brandLabel: "BTL",
    product: {
      id: "emface",
      brand: "BTL",
      name: "Emface®",
      isPrescription: false,
      productClass: "energy_device",
      publicDisplayName: "BTL Emface",
      description:
        "Emface® by BTL is the world's first non-invasive treatment that simultaneously tones facial muscles and tightens skin — no needles, no surgery, no downtime. Using synchronised Radiofrequency and HIFES® technology, it lifts and sculpts the forehead, cheeks, jawline, and double chin in just 20 minutes. Clinically proven to reduce wrinkles by 37% and increase facial lift by 23%.",
      durationMinutes: 20,
      tags: ["Face Lifting", "Wrinkle Reduction", "Skin Tightening", "Jawline"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Single Session", priceAud: 1000 },
          { name: "4 Sessions", priceAud: 4000 },
        ],
      },
      image: "/aesthetic/5.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Arrive with clean skin, free of makeup. Inform your provider of any metal implants, pacemakers, or recent facial injectables prior to your session.",
        after:
          "No downtime — return to normal activities immediately. Mild warmth or pinkness may occur for a few hours and resolves on its own.",
      },
      clientResults: [{ src: IMG(25) }, { src: IMG(26) }, { src: IMG(27) }],
      requiresConsultation: false,
    },
    // NOTE: spec heading says "+1 reward" but no reward body — defer until Sety supplies one.
  },

  // 11 ─── Skinceuticals C E Ferulic ───────────────────────
  {
    brandLabel: "Skinceuticals",
    product: {
      id: "skinceuticals-ce-ferulic",
      brand: "Skinceuticals",
      name: "Skinceuticals C E Ferulic® serum",
      isPrescription: false,
      productClass: "skincare_retail",
      publicDisplayName: "Skinceuticals C E Ferulic",
      description:
        "A revolutionary daytime vitamin C serum that delivers advanced environmental protection and improves the appearance of fine lines, wrinkles, and loss of firmness. This patented formula combines 15% pure vitamin C (L-ascorbic acid), 1% vitamin E (alpha-tocopherol), and 0.5% ferulic acid to neutralize free radicals and enhance antioxidant benefits. Once absorbed, this serum remains effective for a minimum of 72 hours, revealing brighter, more youthful-looking skin.",
      tags: ["Fine lines", "Wrinkles", "Collagen", "Hydration"],
      unitType: "Unit",
      pricing: { kind: "single", priceAud: 182 },
      image: "/aesthetic/8.webp",
      clientResults: [],
      requiresConsultation: false,
    },
    // NOTE: spec heading says "Buy X Get Y for 20% OFF" reward but no reward body — defer until Sety supplies one.
  },

  // 12 ─── Sofwave ─────────────────────────────────────────
  {
    brandLabel: "Sofwave",
    product: {
      id: "sofwave",
      brand: "Sofwave",
      name: "Sofwave™ Skin Tightening",
      isPrescription: false,
      productClass: "energy_device",
      publicDisplayName: "Sofwave Skin Tightening",
      description:
        "Experience the next generation of non-invasive skin tightening with Sofwave™. This FDA-cleared treatment uses proprietary Synchronous Ultrasound Parallel Beam (SUPERB™) technology to stimulate the production of new collagen and elastin. By heating the mid-dermis at the precise depth and temperature, Sofwave™ effectively lifts the eyebrows, neck, and submental area while smoothing fine lines and wrinkles. Results are visible after just one session with no downtime, making it the perfect 'lunchtime' lift for a refreshed, youthful appearance.",
      durationMinutes: 45,
      tags: ["Skin-tightening", "Collagen", "Wrinkles"],
      unitType: "Session",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Full Face & Neck", priceAud: 3500 },
          { name: "Full Face", priceAud: 2750 },
          { name: "Lower Face & Neck", priceAud: 2250 },
        ],
      },
      image: "/aesthetic/3.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid direct sun exposure and tanning for at least one week prior to your appointment. Discontinue use of retinoids or harsh exfoliants 3-5 days before treatment. Arrive with a clean face, free of makeup, lotions, or numbing creams unless otherwise instructed.",
        after:
          "You may resume all normal activities immediately, as there is no downtime. Apply a gentle moisturizer and broad-spectrum SPF 30+ sunscreen daily to protect your skin. Avoid intense heat (saunas, hot tubs) or aggressive facial treatments for 48 hours to allow the skin to settle.",
      },
      clientResults: [{ src: IMG(28) }, { src: IMG(29) }, { src: IMG(30) }],
      requiresConsultation: false,
    },
  },

  // 13 ─── Cynosure Age Spot Removal ──────────────────────
  {
    brandLabel: "Cynosure",
    product: {
      id: "cynosure-age-spot",
      brand: "Cynosure",
      name: "Age Spot Removal",
      isPrescription: false,
      productClass: "laser",
      publicDisplayName: "Age Spot Removal",
      // TODO: spec description was blank — using placeholder. Update when Sety provides copy.
      description:
        "Targeted laser treatment for age spots, sun damage, broken capillaries and rosacea redness. Delivers visible improvement in pigmentation and vascular concerns with minimal downtime.",
      durationMinutes: 45,
      tags: ["Sun damage", "Veins", "Rosacea"],
      unitType: "Session",
      // TODO: spec listed "In Variations" but no prices. Using single placeholder. Update when supplied.
      pricing: { kind: "single", priceAud: 0 },
      image: "/aesthetic/1.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "Avoid sun exposure and tanning on the treatment area for at least 2-4 weeks. Do not wax, pluck, or use depilatory creams on the area for 4 weeks prior (shaving is okay). Arrive with clean skin, free of any lotions, oils, or deodorants.",
        after:
          "Avoid sun exposure and use a broad-spectrum SPF 30+ sunscreen on the treated area daily. Do not use hot tubs, saunas, or perform intense exercise for 24-48 hours. A cold compress can be used to soothe any redness or swelling.",
      },
      clientResults: [{ src: IMG(31) }, { src: IMG(32) }],
      requiresConsultation: false,
    },
  },

  // 14 ─── Restylane Lyft ──────────────────────────────────
  {
    brandLabel: "Restylane",
    product: {
      id: "restylane-lyft",
      brand: "Galderma",
      name: "Restylane Lyft",
      isPrescription: true,
      productClass: "injectables_filler",
      publicDisplayName: "Volume & Contour",
      publicDescription:
        "Replenish volume and smooth the look of deeper lines for a naturally renewed appearance — personalised in consultation.",
      description:
        "Lift, contour, and redefine your look with Restylane Lyft. As the first and only FDA-approved hyaluronic acid filler for both the face and hands, Lyft restores lost volume to your cheeks and smooths away smile lines for a subtle, natural-looking lift. Achieve a smoother, firmer, and more youthful appearance in a single treatment, with results that are both immediate and long-lasting.",
      durationMinutes: 30,
      tags: ["Cheeks", "Smile lines", "Face", "Hands"],
      unitType: "Syringe",
      pricing: {
        kind: "variations",
        variations: [
          { name: "Basic · 1 Syringe", priceAud: 900 },
          { name: "Contour · 2 Syringes", priceAud: 1600, savingsLabel: "save $100" },
          { name: "Lift & Define · 3 Syringes", priceAud: 2250, savingsLabel: "save $300" },
        ],
      },
      image: "/aesthetic/4.webp",
      provider: "Dr. Jane Doe",
      instructions: {
        before:
          "For one week, avoid blood thinners like aspirin and ibuprofen. Skip alcohol for 24 hours. Arrive with a clean, makeup-free face.",
        after:
          "For 24 hours, don't touch the area and avoid intense exercise, heat, and alcohol. Use a cold compress for swelling.",
      },
      clientResults: [{ src: IMG(33) }, { src: IMG(34) }, { src: IMG(35) }],
      requiresConsultation: true,
    },
  },
];

/** Look up a single treatment by its brand label (case-insensitive). */
export function findTreatmentByBrand(brandLabel: string): CatalogTreatment | undefined {
  return TREATMENT_CATALOG.find(
    (t) => t.brandLabel.toLowerCase() === brandLabel.toLowerCase()
  );
}

/** Look up a single treatment by its product id. */
export function findTreatmentByProductId(productId: string): CatalogTreatment | undefined {
  return TREATMENT_CATALOG.find((t) => t.product.id === productId);
}
