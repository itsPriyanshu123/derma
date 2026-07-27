-- ============================================================
--  Refresh service content with the real treatments from
--  dermstrata.wordpress.com. Run in Supabase → SQL Editor.
--  Matches existing rows by title (safe to re-run).
-- ============================================================

update services set
  description = 'Comprehensive dermatological care that finds the root cause of your concern — we examine your skin, lifestyle and eating habits, then build a targeted plan for healthy, clear skin.',
  treatments = array[
    'Acne & acne-scar treatment',
    'Pigmentation & melasma',
    'Chemical peels',
    'HydraFacial',
    'Eczema, psoriasis & fungal infections',
    'Vitiligo',
    'Nail disorders',
    'Dermato-surgery (mole, wart & skin-tag removal)'
  ]
where title = 'Skin Care';

update services set
  description = 'Advanced aesthetic procedures for natural-looking facial rejuvenation and a radiant, youthful glow.',
  treatments = array[
    'Anti-wrinkle injections',
    'Dermal fillers',
    'PRP therapy',
    'Skin & hair threads',
    'Chemical peels'
  ]
where title = 'Aesthetics & Anti-Aging';

update services set
  description = 'State-of-the-art laser technology for precise, comfortable results across a range of skin and hair concerns.',
  treatments = array[
    'Laser hair removal',
    'Tattoo removal',
    'Acne-scar treatment (Fractional CO2, MNRF)',
    'Skin resurfacing',
    'Pigmentation & spot removal'
  ]
where title = 'Laser Treatments';

update services set
  description = 'Advanced hair and scalp care to diagnose hair loss and restore healthy, confident growth.',
  treatments = array[
    'Hair-loss treatment',
    'PRP for hair',
    'Hair transplant',
    'Scalp & dandruff treatment',
    'Hair rejuvenation'
  ]
where title = 'Trichology & Hair';
