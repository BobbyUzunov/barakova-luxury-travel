import type { SiteContent } from "./content";

export const contentEn = {
  brand: {
    name: "Barakova Luxury Travel",
    shortName: "Barakova",
    subtitle: "by Bogdana Barakova",
  },
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Destinations", href: "#destinations" },
    { label: "Cruises", href: "#cruises" },
    { label: "About", href: "#about" },
    { label: "Journal", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  headerCta: "Send inquiry",
  hero: {
    title: "Your dream escape, planned down to the finest detail",
    ctaLabel: "Request a consultation",
    phoneLinkLabel: "Call now",
    scrollLabel: "Continue down",
  },
  imageAlts: {
    hero: "Overwater villas in the Maldives seen from above",
    profileMain: "Portrait of Bogdana Barakova",
    profileSecondary: "Bogdana Barakova, luxury travel consultant",
  },
  servicesSection: {
    eyebrow: "Services",
    title: "How I can help",
  },
  services: [
    {
      title: "Luxury Vacations",
      description:
        "Selected hotels, resorts, and experiences for travelers who value comfort, style, and calm.",
    },
    {
      title: "Wedding and Romantic Trips",
      description:
        "Ideas for honeymoons, anniversaries, and intimate milestones shaped with attention to atmosphere and detail.",
    },
    {
      title: "Boutique Hotels",
      description:
        "Small, stylish, characterful stays that bring a sense of individuality, warmth, and class.",
    },
    {
      title: "Premium Family Vacations",
      description:
        "Family trips where comfort, safety, and thoughtful organization come first.",
    },
    {
      title: "Exotic Destinations",
      description:
        "Distant routes, beautiful beaches, culture, nature, and experiences beyond standard offers.",
    },
    {
      title: "Personal Itineraries",
      description:
        "Planning shaped around your rhythm, budget, interests, and preferred style of travel.",
    },
  ],
  steps: [
    {
      title: "Share your vision",
      description:
        "Tell us where you would love to go and how you want to feel.",
    },
    {
      title: "Refine the details",
      description:
        "We discuss your dates, budget and the little things that matter to you.",
    },
    {
      title: "Explore your options",
      description:
        "Discover carefully selected options shaped around your preferences.",
    },
    {
      title: "Choose with confidence",
      description:
        "We help you compare the possibilities and clarify the next steps.",
    },
  ],
  processSection: {
    eyebrow: "Your Journey",
    title: "From inspiration to your next journey",
    description:
      "Your wishes are our starting point. Together, we refine the details and find the right direction.",
  },
  destinationsSection: {
    eyebrow: "Destinations",
    title: "Luxury destinations around the world",
    viewAllLabel: "View all destinations",
  },
  destinationFilters: {
    groupLabel: "Filter by type of trip",
    all: "All",
    categories: {
      islands: "Islands & beaches",
      cities: "Cities & culture",
      europe: "Europe",
    },
    resultsLabel: "Destinations shown: {count}",
  },
  destinations: [
    {
      name: "Maldives",
      category: "islands",
      description:
        "Overwater villas, serenity, and a complete feeling of luxury.",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=88",
      detail:
        "The Maldives are made for slowing down. This is a refined choice for romance, honeymoons, and private resort escapes where space, service, and the feeling of calm matter most.",
      highlights: [
        "Overwater villas with direct lagoon access",
        "A serene setting for romantic and restorative travel",
        "Premium resort service shaped around privacy and comfort",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Seychelles",
      category: "islands",
      description:
        "One of the most beautiful island destinations in the world.",
      image:
        "https://images.unsplash.com/photo-1553829176-61484f865ac3?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Seychelles feel naturally elegant and quietly romantic. They are perfect for clients looking for extraordinary beaches, privacy, and a softer island experience away from mass tourism.",
      highlights: [
        "Iconic beaches, granite rocks, and crystal-clear water",
        "Boutique hotels with a strong sense of privacy",
        "A beautiful choice for romance and special occasions",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1626085263072-d503e3dea011?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Japan",
      category: "cities",
      description:
        "Elegant culture, modern cities, temples, and exceptional cuisine.",
      image:
        "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Japan is for travelers seeking a refined balance of tradition, modern luxury, and remarkable precision. It is ideal for cultural itineraries, gourmet journeys, or a stylish city-focused escape.",
      highlights: [
        "Temples, gardens, and a calm sense of beauty",
        "Premium hotels, ryokan stays, and elevated service",
        "Kyoto, Tokyo, and routes shaped around culture, cuisine, and style",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Mauritius",
      category: "islands",
      description:
        "A perfect combination of relaxation and premium service.",
      image:
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Mauritius offers a polished balance of tropical lagoons, green landscapes, and resort comfort. It works beautifully for couples, families, and clients who want a high-standard holiday that feels effortless.",
      highlights: [
        "Lagoons, beaches, and a calm tropical atmosphere",
        "Premium hotels with thoughtful comfort for different travel styles",
        "A refined balance of relaxation, nature, and service",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1513415563383-4e580ed27a46?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Zanzibar",
      category: "islands",
      description:
        "Tropical beaches and an authentic island atmosphere.",
      image:
        "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Zanzibar combines beautiful beaches, warm ocean water, and an authentic cultural rhythm. It is a destination for travelers who want tropical beauty with color, local character, and a sense of place.",
      highlights: [
        "White beaches and warm tropical water",
        "Authentic atmosphere and cultural experiences",
        "A strong choice for combining beach time with a wider itinerary",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1620896712848-d05411ec91ec?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Sicily",
      category: "europe",
      description:
        "Mediterranean charm, beautiful coasts, history, and Italian cuisine.",
      image:
        "https://images.unsplash.com/photo-1753695855696-215fc5f88828?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Sicily is rich, sunlit, and full of character. It brings together coastal landscapes, historic towns, wine experiences, and the Italian rhythm that makes a holiday feel truly memorable.",
      highlights: [
        "Boutique hotels, coastal towns, and sea views",
        "Cuisine, wine, history, and an authentic atmosphere",
        "A beautiful fit for romantic or culture-led itineraries",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1753695855696-215fc5f88828?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1767777995688-a72b6d316260?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1691160330058-d6ea8616d60c?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Dubai",
      category: "cities",
      description:
        "Modern luxury, impressive architecture, and world-class hotels.",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Dubai is ideal for clients who enjoy modern energy, high standards, and variety. It brings together luxury hotels, dining, shopping, beaches, and dramatic skyline views in one polished destination.",
      highlights: [
        "World-class hotels, restaurants, and rooftop experiences",
        "Beach, city break, and premium lifestyle in one trip",
        "A strong winter-season option for a short luxury escape",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "China",
      category: "cities",
      description:
        "Imperial history, modern megacities, and unforgettable views.",
      image:
        "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=88",
      detail:
        "China offers scale, culture, and contrast. From the Great Wall and ancient temples to modern hotels and cities with global energy, the itinerary can be shaped around the client's personal travel style.",
      highlights: [
        "History, architecture, and iconic cultural landmarks",
        "Luxury city hotels and dramatic views",
        "Ideal for rich cultural routes and premium city experiences",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1513415564515-763d91423bdd?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Dominican Republic",
      category: "islands",
      description:
        "Caribbean beaches, palms, warm ocean, and resort relaxation.",
      image:
        "https://images.unsplash.com/photo-1781901340491-4b7220d28f2f?auto=format&fit=crop&w=1200&q=88",
      detail:
        "The Dominican Republic is a bright, easy, and comfortable Caribbean choice. It is ideal for clients who want a beautiful beach, a well-selected resort, calm days, and a complete feeling of escape.",
      highlights: [
        "White-sand beaches and warm Caribbean water",
        "Resort hotels with comfort for couples and families",
        "A strong choice for relaxation, romance, and effortless holidays",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1781901340491-4b7220d28f2f?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1705507972578-78537a2dda73?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Singapore",
      category: "cities",
      description:
        "Futuristic architecture, lush gardens, fine dining, and flawless order.",
      image:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Singapore is made for clients seeking urban luxury, cleanliness, impressive architecture, and world-class dining. It works beautifully as a premium city escape or as an elegant stop on a wider Asia itinerary.",
      highlights: [
        "Luxury hotels, skyline views, and a refined city atmosphere",
        "Fine dining, boutiques, gardens, and cultural districts",
        "Ideal for a stylish city stay or a stopover toward Asia",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "USA",
      category: "cities",
      description:
        "Iconic cities, road trips, nature, and premium experiences.",
      image:
        "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=88",
      detail:
        "The USA can become many different luxury journeys: New York, California, national parks, road trips, or a blend of city, nature, and lifestyle. It is perfect for a fully personalized itinerary.",
      highlights: [
        "Major cities, hotels, culture, and landmark experiences",
        "Flexible routing shaped around personal travel interests",
        "A blend of city, nature, and lifestyle travel",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Mexico",
      category: "islands",
      description:
        "Caribbean sea, boutique resorts, culture, and vibrant gastronomy.",
      image:
        "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Mexico is rich in beach, culture, and cuisine. It can be planned as a resort holiday, a romantic escape, or a route with ruins, cenotes, boutique hotels, and authentic experiences.",
      highlights: [
        "Beaches, boutique resorts, and Caribbean views",
        "Culture, ancient ruins, cenotes, and gastronomy",
        "Suitable for romantic, family, or more adventurous trips",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1775159363607-c78429fe81af?auto=format&fit=crop&w=1200&q=88",
      ],
    },
  ],
  cruisesSection: {
    eyebrow: "Cruises",
    title: "Premium cruise itineraries",
    description:
      "Selected sea itineraries shaped for effortless travel, refined rhythm, and a beautifully arranged experience.",
    viewAllLabel: "View all cruises",
  },
  cruises: [
    {
      name: "Mediterranean Cruise",
      description:
        "Italy, France, and Spain in an elegant rhythm by the sea.",
      image:
        "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=88",
      detail:
        "A Mediterranean cruise is ideal for clients who want to combine sea views, beautiful ports, culture, cuisine, and comfortable travel without changing hotels every few days.",
      highlights: [
        "Routes through Italy, France, Spain, and beautiful coastal cities",
        "Comfort on board with different experiences at every stop",
        "A polished choice for couples, families, and first-time cruise travelers",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Greek Islands",
      description:
        "Island ease, whitewashed views, sunsets, and calm days at sea.",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=88",
      detail:
        "A Greek Islands cruise brings ease, sunshine, and beautiful stops. It is perfect for travelers who want to see more places while keeping the calm feeling of a holiday.",
      highlights: [
        "Santorini, Mykonos, Crete, and smaller island stops",
        "Mediterranean cuisine, sunsets, and sea views",
        "A beautiful option for romantic or relaxed summer travel",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1580502304784-8985b7eb7260?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Caribbean Cruise",
      description:
        "Warm ocean, soft beaches, and colorful island stops.",
      image:
        "https://images.unsplash.com/photo-1717541262982-731503ac4dc2?auto=format&fit=crop&w=1200&q=88",
      detail:
        "A Caribbean cruise is made for sun, beautiful beaches, and an effortless atmosphere. The route can include several islands, each with its own character and mood.",
      highlights: [
        "Bahamas, Dominican Republic, Mexico, and tropical island stops",
        "Beaches, lagoons, calm days, and colorful local culture",
        "A strong winter escape toward warm destinations",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1717541262982-731503ac4dc2?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Norwegian Fjords",
      description:
        "Silence, dramatic fjords, and scenery that stays with you.",
      image:
        "https://images.unsplash.com/photo-1783254162865-4d809ce181ae?auto=format&fit=crop&w=1200&q=88",
      detail:
        "A Norwegian fjords cruise is for clients who want natural beauty, clean air, and a slower, refined travel atmosphere shaped around extraordinary scenery.",
      highlights: [
        "Fjords, waterfalls, mountains, and small harbor towns",
        "Ideal for nature, photography, and quiet travel",
        "A different kind of luxury focused on views and calm",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1783254162865-4d809ce181ae?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1705512604302-3dc9d171832c?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1664825381616-5cb8397fd9b1?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Dubai and Arabian Gulf",
      description:
        "Modern luxury, warm weather, and striking city horizons.",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=88",
      detail:
        "This cruise works beautifully in the cooler months, combining urban luxury, sea days, modern architecture, and impressive regional stops.",
      highlights: [
        "Dubai, Abu Dhabi, and selected stops in the region",
        "Luxury hotel stays before or after the cruise",
        "A compact journey with a rich sense of experience",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=1200&q=88",
      ],
    },
    {
      name: "Japan and Asia",
      description:
        "Culture, precision, and selected stops with a distinct rhythm.",
      image:
        "https://images.unsplash.com/photo-1724325085814-2652cbe91d53?auto=format&fit=crop&w=1200&q=88",
      detail:
        "Cruise routes in Asia can combine Japan, Singapore, China, and other seasonal stops. They are ideal for clients who want culturally rich travel with the comfort of a sea itinerary.",
      highlights: [
        "Japan, Singapore, China, and selected Asian ports",
        "Culture, cuisine, city luxury, and sea travel in one route",
        "A refined option for clients who want something distinctive and well organized",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1724325085814-2652cbe91d53?auto=format&fit=crop&w=1400&q=88",
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=88",
      ],
    },
  ],
  destinationModal: {
    eyebrow: "Destination",
    highlightsTitle: "What to expect",
    galleryTitle: "Inspiration",
    closeLabel: "Close destination details",
    cta: "Request a consultation for this destination",
  },
  blogSection: {
    eyebrow: "Journal",
    title: "Personal travel stories and advice",
    description:
      "Personal notes, inspiration, and carefully selected advice for calmer, more meaningful travel.",
    viewAllLabel: "View all articles",
  },
  blog: {
    readMoreLabel: "Read the article",
    closeLabel: "Close article",
    posts: [
      {
        title: "How I choose a hotel that is truly worth it",
        excerpt:
          "On atmosphere, location, and the quiet details that turn a stay into a real experience.",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=88",
        date: "",
        category: "Personal experience",
        readTime: "1 min read",
        paragraphs: [
          "When I choose a hotel, I do not look only at beautiful photos. Location, calm, quality of service, and whether the place matches the travel style all matter.",
          "Sometimes the best choice is not the most popular hotel, but the one with the right atmosphere for the person traveling. That is why I compare not only price and category, but the complete experience.",
          "At Barakova Luxury Travel, I select proposals so the client receives not just accommodation, but confidence that the trip has been planned with attention to detail.",
        ],
      },
      {
        title: "The Maldives beyond the beautiful photos",
        excerpt:
          "How to choose the right island, the right villa style, and the feeling that best fits your escape.",
        image:
          "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=88",
        date: "",
        category: "Destinations",
        readTime: "1 min read",
        paragraphs: [
          "The Maldives may look equally beautiful in photos, but every island feels different. Some are better for silence and romance, others for families, water sports, or a richer program.",
          "Transfers, island size, beach quality, restaurants, villa type, and service level all matter. These details shape whether the holiday feels effortless and special.",
          "My approach is to choose the island around the person, not just around the offer. That is how the Maldives become a personal experience instead of a standard booking.",
        ],
      },
      {
        title: "Why a personal itinerary changes the entire journey",
        excerpt:
          "A well-shaped route brings calm, ease, and more space for the moments that truly matter.",
        image:
          "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=88",
        date: "",
        category: "Planning",
        readTime: "1 min read",
        paragraphs: [
          "A well-planned itinerary does not mean every minute has to be filled. It gives structure, calm, and freedom to enjoy the place without unnecessary stress.",
          "When the route fits your rhythm, interests, and budget, the journey feels much easier. It avoids unsuitable locations, inconvenient transfers, and last-minute random decisions.",
          "That is why I believe in a personal approach: the beautiful destination is only the beginning, and the true experience comes from arranging the details well.",
        ],
      },
    ],
  },
  trustSection: {
    eyebrow: "Trust",
    title: "Why clients choose Barakova Luxury Travel",
  },
  trustItems: [
    {
      title: "Personal Approach",
      description:
        "Every proposal is selected around your wishes, travel style, and personal idea of comfort.",
    },
    {
      title: "Selected Luxury Proposals",
      description:
        "You receive a thoughtful selection, not random mass-market offers.",
    },
    {
      title: "Time Saved",
      description:
        "You avoid hours of searching and comparing, and receive clear, meaningful, suitable options.",
    },
    {
      title: "Attention to Every Detail",
      description:
        "From the hotel and location to the experiences on site, everything is arranged with the complete feeling in mind.",
    },
  ],
  testimonials: {
    section: {
      eyebrow: "Testimonials",
      title: "What our clients say",
    },
    // The section stays hidden until real client testimonials are added here.
    items: [],
  },
  profileStats: [
    "Dozens of countries visited",
    "Hundreds of landmarks explored",
    "Personal approach",
    "Curated experiences",
  ],
  about: {
    eyebrow: "Profile",
    title: "Meet Bogdana Barakova",
    intro:
      "Behind Barakova Luxury Travel is personal experience, dozens of countries visited, and a passion for journeys that become real memories.",
    paragraphs: [
      "Hello, I am Bogdana Barakova — a traveler at heart and someone who believes every trip can become a special experience when planned with attention to detail.",
      "Over the years, I have visited dozens of countries and hundreds of remarkable places. I always look for the balance between style, comfort, quality, and authentic experience — not just a beautiful destination, but a journey that leaves a memory.",
      "I love discovering boutique hotels, hidden places, local traditions, and routes away from mass tourism. With Barakova Luxury Travel, I share my personal experience and help people plan their dream vacations better, more calmly, and more wisely.",
    ],
    mission:
      "My mission is to turn the dream destination into a well-planned and unforgettable experience.",
    tags: ["Luxury consulting", "Boutique selection", "Personal planning"],
  },
  signature: {
    eyebrow: "Signature by Bogdana",
    title: "Bogdana's Favorite Destinations",
    subtitle:
      "Places I have personally visited and would recommend again.",
    storyQuote:
      "The best journeys are not measured in kilometers, but in memories.",
    recommendationLabel: "Why I recommend it",
    signature: "— Bogdana Barakova",
    destinations: [
      {
        name: "Maldives",
        reason:
          "Because they are one of the few places in the world where you can truly disconnect from everyday life and enjoy peace, nature, and real comfort.",
        image:
          "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=88",
      },
      {
        name: "Japan",
        reason:
          "Japan impresses with a rare balance of tradition, aesthetics, modernity, and thoughtful attention to every detail.",
        image:
          "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=88",
      },
      {
        name: "Italy",
        reason:
          "Italy is a place that always impresses with its atmosphere, cuisine, culture, and beautiful coastal towns.",
        image:
          "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=88",
      },
      {
        name: "Seychelles",
        reason:
          "Seychelles are the perfect choice for travelers seeking romance, calm, and some of the most beautiful beaches in the world.",
        image:
          "https://images.unsplash.com/photo-1553829176-61484f865ac3?auto=format&fit=crop&w=1200&q=88",
      },
    ],
  },
  finalCta: {
    eyebrow: "Contact",
    title: "Ready for your next unforgettable journey?",
    subtitle: "Let us create your next luxury experience.",
    button: "Send inquiry",
  },
  inquiryAgent: {
    launcherLabel: "AI assistant",
    launcherShortLabel: "AI",
    launcherByline: "by Barakova Luxury Travel",
    launcherBylineShort: "by Barakova",
    title: "AI assistant",
    subtitle: "Ask a question and get an orienting travel answer",
    placeholder: "Type your question...",
    send: "Send",
    sending: "Thinking...",
    close: "Close chat",
    welcome:
      "Hello! I am the AI assistant for Barakova Luxury Travel. Ask about services, destinations, the consultation process, or how to get in touch. For exact prices and availability, please use the inquiry form.",
    contactCta: "Go to inquiry form",
    contactSuggest:
      "When you are ready, you can continue with the inquiry form.",
    handoffPreviewTitle: "Review before the form",
    handoffPreviewLead:
      "This is a summary of the preferences collected so far. You can return to the conversation to refine details, or use them in the form.",
    handoffPreviewBack: "Back to conversation",
    handoffPreviewUse: "Use in the form",
    handoffStorageError:
      "We could not prepare the form locally. Try again or copy the summary.",
    handoffStorageRetry: "Try again",
    handoffCopySummary: "Copy summary",
    handoffCopyDone: "Copied",
    newChat: "New conversation",
    scrollToLatest: "Jump to latest messages",
    error: "Something went wrong. Please try again.",
    poweredNote:
      "Common questions are answered instantly; more complex ones use AI assistance.",
    disclaimer:
      "Answers are orienting and do not confirm prices, availability, or bookings. For a personal consultation, use the inquiry form.",
    sourceLabels: {
      faq: "Quick answer",
      ai: "Personalized answer",
    },
  },
  contact: {
    eyebrow: "Inquiry",
    title: "Request your private consultation",
    subtitle:
      "Share what you are looking for and receive carefully selected ideas for your next journey.",
    signature: "Bogdana Barakova",
    phoneCallout: {
      title: "Prefer a direct conversation?",
      lead: "Reach us at",
      trail: "or complete the form and we will contact you.",
    },
    fields: {
      fullName: "Full name",
      email: "Email",
      phone: "Phone",
      destination: "Desired destination",
      travelStartDate: "Start date",
      travelEndDate: "End date",
      datesFlexible: "Dates are flexible / not yet confirmed",
      travelers: "Number of travelers",
      budget: "Approximate budget",
      message: "Message",
    },
    placeholders: {
      message: "Briefly tell us what you are looking for...",
    },
    dateHelp: "Dates are optional. Choose them from the calendar.",
    detailsToggle: "+ Add destination, dates and budget (optional)",
    requiredMark: "*",
    submit: "Request a Private Consultation",
    submitting: "Sending...",
    handoffAppliedNotice:
      "We added information from the conversation. Please review before sending.",
    handoffConflictNotice:
      "The summary in the form was edited. You can keep it or replace it with the latest conversation summary.",
    handoffReplaceSummary: "Replace conversation summary",
    handoffMessageTooLongNotice:
      "There is not enough room for the summary. Shorten your message and try again — your text was left unchanged.",
    handoffEditMessage: "Edit message",
    validation: {
      fullName: "Please enter your full name.",
      email: "Please enter a valid email address.",
      phone: "Please enter a phone number.",
      travelStartDate: "Please choose a valid start date.",
      travelEndDate: "Please choose a valid end date.",
      travelEndBeforeStart: "The end date cannot be before the start date.",
      travelStartInPast: "The start date cannot be before today.",
      messageTooLong:
        "The message is too long. Shorten your text or the summary before sending.",
      captcha: "The security check has not finished yet. Please wait a moment and try again.",
      submitError:
        "There was a problem sending your inquiry. Please try again.",
    },
    success: {
      title: "Thank you for your inquiry.",
      message: "We will contact you as soon as possible.",
      reset: "Send another inquiry",
    },
  },
  footer: {
    quote: "Your next unforgettable journey begins here.",
    brandText:
      "Personal consulting for luxury journeys, selected with attention to every detail.",
    navigationTitle: "Navigation",
    contactsTitle: "Contacts",
    languageTitle: "Languages",
    languageNames: {
      bg: "Български",
      en: "English",
    },
    copyright: "© 2026 Barakova Luxury Travel",
    rights: "All rights reserved.",
    developerCredit: "Design & development: Bobby Uzunov",
  },
} satisfies SiteContent;
