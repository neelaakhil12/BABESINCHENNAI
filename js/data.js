// ============================================================================
// BABESINCHENAI — Centralized 43 Verified Chennai Profiles & Exclusive Dataset
// ============================================================================

(function () {
  const PROFILES_SEED = [
    ['Riya', 'Riya Sharma', 25, 'T. Nagar, Chennai', 'Featured', 'Featured', '4.9', "5'6\"", 'English, Tamil, Hindi', 'Luxury Glamour Companion in Chennai Tonight'],
    ['Anika', 'Anika Nair', 24, 'Nungambakkam, Chennai', 'New Arrivals', 'New', '4.8', "5'7\"", 'English, Tamil, Malayalam', 'Verified Premium Model Available Now'],
    ['Nisha', 'Nisha Reddy', 26, 'Adyar, Chennai', 'Popular', 'Popular', '4.9', "5'5\"", 'English, Tamil, Telugu', 'Independent Chennai Model for Evening Bookings'],
    ['Pooja', 'Pooja Menon', 25, 'Anna Nagar, Chennai', 'VIP', 'Verified', '4.9', "5'8\"", 'English, Hindi, Tamil', 'VIP Elite Companion in Chennai Today'],
    ['Kiara', 'Kiara Verma', 23, 'Velachery, Chennai', 'New Arrivals', 'New', '4.8', "5'6\"", 'English, Tamil', 'Fresh Fashion Model Available in Chennai'],
    ['Meera', 'Meera Krishnan', 27, 'OMR, Chennai', 'VIP', 'Popular', '4.9', "5'7\"", 'English, Tamil, Malayalam', 'High-Class VIP Companion Along OMR'],
    ['Sheetal', 'Sheetal Iyer', 24, 'Alwarpet, Chennai', 'Featured', 'Featured', '4.8', "5'6\"", 'English, Hindi, Tamil', 'Refined Glamour Model in Alwarpet'],
    ['Divya', 'Divya Rao', 25, 'Besant Nagar, Chennai', 'Popular', 'Verified', '4.9', "5'5\"", 'English, Tamil, Telugu', 'Verified Chennai Model Available Tonight'],
    ['Ishita', 'Ishita Kapoor', 26, 'Boat Club, Chennai', 'VIP', 'Featured', '4.9', "5'7\"", 'English, Hindi, Tamil', 'Exclusive Boat Club VIP Companion'],
    ['Neha', 'Neha Patel', 24, 'ECR, Chennai', 'New Arrivals', 'New', '4.8', "5'5\"", 'English, Hindi', 'Charming New Arrival Available on ECR'],
    ['Sanya', 'Sanya Gill', 25, 'Mylapore, Chennai', 'Popular', 'Popular', '4.9', "5'6\"", 'English, Tamil', 'Popular Independent Model in Mylapore'],
    ['Priya', 'Priya Deshmukh', 27, 'Guindy, Chennai', 'Featured', 'Verified', '4.9', "5'8\"", 'English, Tamil, Telugu', 'Luxury Executive Companion in Guindy'],
    ['Kavya', 'Kavya Subramanian', 23, 'Teynampet, Chennai', 'New Arrivals', 'New', '4.9', "5'6\"", 'English, Tamil', 'Graceful Glamour Model in Teynampet'],
    ['Aarti', 'Aarti Malhotra', 26, 'Kilpauk, Chennai', 'VIP', 'Featured', '4.8', "5'7\"", 'English, Hindi, Tamil', 'Poised VIP Companion in Kilpauk'],
    ['Tanya', 'Tanya Bhatia', 22, 'Porur, Chennai', 'New Arrivals', 'New', '4.8', "5'5\"", 'English, Hindi', 'Radiant New Face Available in Porur'],
    ['Shruti', 'Shruti Sundaram', 25, 'Thiruvanmiyur, Chennai', 'Popular', 'Verified', '4.9', "5'6\"", 'English, Tamil', 'Warm & Welcoming Companion Near ECR'],
    ['Aisha', 'Aisha Khan', 24, 'Kotturpuram, Chennai', 'VIP', 'Popular', '4.9', "5'7\"", 'English, Hindi, Urdu', 'Sophisticated Evening Companion in Kotturpuram'],
    ['Simran', 'Simran Kaur', 25, 'Sholinganallur, Chennai', 'Featured', 'Featured', '4.8', "5'8\"", 'English, Hindi, Punjabi', 'Elite OMR Luxury Companion Tonight'],
    ['Diya', 'Diya Venkatesh', 23, 'Adyar, Chennai', 'New Arrivals', 'New', '4.9', "5'5\"", 'English, Tamil', 'Stylish Young Model Available in Adyar'],
    ['Roshni', 'Roshni Chawla', 26, 'Nungambakkam, Chennai', 'VIP', 'Verified', '4.9', "5'7\"", 'English, Hindi, Tamil', 'Five-Star Hotel Ready VIP Model'],
    ['Tara', 'Tara Pillai', 24, 'T. Nagar, Chennai', 'Popular', 'Popular', '4.8', "5'6\"", 'English, Tamil, Malayalam', 'Charming Independent Model in T. Nagar'],
    ['Mahi', 'Mahi Agarwal', 22, 'Anna Nagar, Chennai', 'New Arrivals', 'New', '4.9', "5'5\"", 'English, Hindi', 'Vibrant New Arrival in Anna Nagar'],
    ['Zoya', 'Zoya Siddiqui', 25, 'Guindy, Chennai', 'VIP', 'Featured', '4.9', "5'7\"", 'English, Hindi, Tamil', 'Discreet Luxury Companion Near Guindy'],
    ['Nandini', 'Nandini Raj', 27, 'Alwarpet, Chennai', 'Featured', 'Verified', '4.8', "5'6\"", 'English, Tamil, Telugu', 'Cultured Dinner & Lounge Companion'],
    ['Palak', 'Palak Joshi', 23, 'Velachery, Chennai', 'Popular', 'Popular', '4.9', "5'5\"", 'English, Hindi', 'Verified Independent Model in Velachery'],
    ['Aditi', 'Aditi Kulkarni', 25, 'OMR, Chennai', 'Featured', 'Featured', '4.9', "5'7\"", 'English, Hindi, Marathi', 'Poised Glamour Model Along OMR'],
    ['Sneha', 'Sneha Gupta', 22, 'Besant Nagar, Chennai', 'New Arrivals', 'New', '4.8', "5'6\"", 'English, Hindi, Tamil', 'Fresh Beachside Companion in Besant Nagar'],
    ['Ritika', 'Ritika Bose', 26, 'Boat Club, Chennai', 'VIP', 'Verified', '4.9', "5'7\"", 'English, Hindi, Bengali', 'High-Profile VIP Companion in Chennai'],
    ['Vani', 'Vani Natarajan', 24, 'Mylapore, Chennai', 'Popular', 'Popular', '4.8', "5'5\"", 'English, Tamil', 'Classic South Indian Glamour Model'],
    ['Komal', 'Komal Thakur', 25, 'Teynampet, Chennai', 'VIP', 'Featured', '4.9', "5'8\"", 'English, Hindi', 'Glamorous Lounge & Suite Companion'],
    ['Lavanya', 'Lavanya Murthy', 26, 'ECR, Chennai', 'Featured', 'Verified', '4.9', "5'6\"", 'English, Tamil, Telugu', 'Relaxed Weekend & Coastal Companion'],
    ['Preeti', 'Preeti Saxena', 24, 'Kilpauk, Chennai', 'New Arrivals', 'New', '4.8', "5'6\"", 'English, Hindi', 'New Verified Face in Central Chennai'],
    ['Kriti', 'Kriti Sen', 23, 'Nungambakkam, Chennai', 'Popular', 'Popular', '4.9', "5'7\"", 'English, Hindi, Tamil', 'Most Requested Companion Tonight'],
    ['Bhavna', 'Bhavna Shetty', 27, 'Guindy, Chennai', 'VIP', 'Verified', '4.9', "5'7\"", 'English, Kannada, Tamil', 'Executive Hotel Companion in Guindy'],
    ['Trisha', 'Trisha Roy', 24, 'Adyar, Chennai', 'Featured', 'Featured', '4.8', "5'6\"", 'English, Bengali, Hindi', 'Articulate & Elegant Chennai Model'],
    ['Sonal', 'Sonal Mehta', 25, 'T. Nagar, Chennai', 'Popular', 'Verified', '4.9', "5'5\"", 'English, Hindi, Gujarati', 'Verified Independent Companion Tonight'],
    ['Hema', 'Hema Prakash', 26, 'Thiruvanmiyur, Chennai', 'VIP', 'Popular', '4.8', "5'6\"", 'English, Tamil', 'Refined South Chennai VIP Profile'],
    ['Rhea', 'Rhea Dsouza', 23, 'Alwarpet, Chennai', 'New Arrivals', 'New', '4.9', "5'7\"", 'English, Hindi', 'Chic Contemporary Model in Alwarpet'],
    ['Juhi', 'Juhi Khanna', 25, 'Anna Nagar, Chennai', 'Featured', 'Featured', '4.9', "5'6\"", 'English, Hindi, Punjabi', 'Warm & Sophisticated Evening Model'],
    ['Maya', 'Maya Raghavan', 24, 'Kotturpuram, Chennai', 'Popular', 'Verified', '4.8', "5'5\"", 'English, Tamil, Malayalam', 'Graceful Companion in Kotturpuram'],
    ['Ira', 'Ira Deshpande', 22, 'Sholinganallur, Chennai', 'New Arrivals', 'New', '4.9', "5'6\"", 'English, Hindi', 'Fresh Verified Model on OMR'],
    ['Nidhi', 'Nidhi Varma', 26, 'Porur, Chennai', 'VIP', 'Featured', '4.9', "5'7\"", 'English, Hindi, Tamil', 'Premium Discreet Companion in Porur'],
    ['Sana', 'Sana Mirza', 25, 'Nungambakkam, Chennai', 'VIP', 'Verified', '4.9', "5'8\"", 'English, Hindi, Tamil', 'Signature Luxury Model Available Tonight'],
    ['Aanya', 'Aanya Krishnan', 23, 'Nungambakkam, Chennai', 'New Arrivals', 'New', '4.9', "5'6\"", 'English, Tamil, Hindi', 'Fresh Glamour Companion in Nungambakkam'],
    ['Meghna', 'Meghna Nair', 25, 'Adyar, Chennai', 'VIP', 'Featured', '4.9', "5'7\"", 'English, Tamil, Malayalam', 'Poised Luxury Companion in Adyar'],
    ['Roshini', 'Roshini Iyer', 24, 'T. Nagar, Chennai', 'Popular', 'Verified', '4.8', "5'6\"", 'English, Tamil', 'Charming Verified Model in T. Nagar'],
    ['Ananya', 'Ananya Reddy', 26, 'Guindy, Chennai', 'VIP', 'Featured', '4.9', "5'8\"", 'English, Telugu, Tamil', 'Five-Star Hotel Ready VIP Companion'],
    ['Kajal', 'Kajal Sharma', 22, 'Alwarpet, Chennai', 'New Arrivals', 'New', '4.9', "5'5\"", 'English, Hindi', 'Radiant Young Model in Alwarpet'],
    ['Devika', 'Devika Menon', 27, 'Boat Club, Chennai', 'VIP', 'Verified', '4.9', "5'7\"", 'English, Tamil, Malayalam', 'Exclusive Boat Club Evening Companion'],
    ['Pari', 'Pari Kapoor', 23, 'Anna Nagar, Chennai', 'Popular', 'Popular', '4.8', "5'6\"", 'English, Hindi, Punjabi', 'Warm & Stylish Model in Anna Nagar'],
    ['Swati', 'Swati Deshmukh', 25, 'OMR, Chennai', 'Featured', 'Verified', '4.9', "5'6\"", 'English, Hindi, Marathi', 'Executive Companion Along OMR Corridor'],
    ['Ritisha', 'Ritisha Bose', 24, 'ECR, Chennai', 'New Arrivals', 'New', '4.9', "5'7\"", 'English, Bengali, Hindi', 'Coastal Resort & Weekend Companion'],
    ['Charu', 'Charu Sundaram', 26, 'Besant Nagar, Chennai', 'Popular', 'Popular', '4.8', "5'6\"", 'English, Tamil', 'Graceful Seaside Companion Tonight'],
    ['Navya', 'Navya Rao', 23, 'Velachery, Chennai', 'New Arrivals', 'New', '4.9', "5'5\"", 'English, Telugu, English', 'Fresh Independent Model in Velachery'],
    ['Mahima', 'Mahima Patel', 25, 'Mylapore, Chennai', 'Featured', 'Featured', '4.9', "5'7\"", 'English, Hindi, Gujarati', 'Refined Dinner & Lounge Companion'],
    ['Esha', 'Esha Kulkarni', 24, 'Teynampet, Chennai', 'VIP', 'Verified', '4.9', "5'6\"", 'English, Hindi, Tamil', 'Discreet VIP Companion in Teynampet'],
    ['Rhea', 'Rhea Varghese', 26, 'Kilpauk, Chennai', 'Popular', 'Popular', '4.8', "5'7\"", 'English, Malayalam, Tamil', 'Articulate & Elegant Chennai Model'],
    ['Tisha', 'Tisha Khanna', 22, 'Thiruvanmiyur, Chennai', 'New Arrivals', 'New', '4.9', "5'5\"", 'English, Hindi', 'Vibrant New Face Near ECR'],
    ['Amaira', 'Amaira Gill', 25, 'Nungambakkam, Chennai', 'VIP', 'Featured', '4.9', "5'8\"", 'English, Hindi, Punjabi', 'Signature Elite Companion Available Tonight']
  ];

  const BIO_TEMPLATES = [
    (fullName, area) => `${fullName} is a poised, verified independent model in ${area} known for warm conversation, refined style, and complete discretion.`,
    (fullName, area) => `Based in ${area}, ${fullName} brings effortless elegance, punctual professionalism, and a welcoming charm to every luxury evening.`,
    (fullName, area) => `A curated favourite around ${area}, ${fullName} combines modern glamour with cultured hospitality for dinners, lounges, and private suites.`,
    (fullName, area) => `${fullName} is an articulate, handpicked companion in ${area} offering a relaxed, respectful, and strictly confidential experience.`
  ];

  const models = PROFILES_SEED.map((row, idx) => {
    const [name, fullName, age, area, category, mobileBadge, rating, height, languages, tagline] = row;
    const num = String(idx + 1).padStart(2, '0');
    const photoCount = 18 + ((idx * 5) % 21);
    const tags = Array.from(new Set([category, 'Verified', 'Chennai Models', idx % 3 === 0 ? 'Popular' : category]));
    return {
      id: `${name.toLowerCase()}-${idx + 1}`,
      name,
      fullName,
      tagline,
      rating,
      nationality: 'Indian',
      age,
      location: 'Chennai',
      area,
      category,
      badge: 'Verified',
      mobileBadge,
      available: true,
      photoCount,
      image: `assets/models/profile-${num}.webp`,
      height,
      languages,
      bio: BIO_TEMPLATES[idx % BIO_TEMPLATES.length](fullName, area),
      tags
    };
  });

  const exclusiveCats = ['Hot Shoots', 'Bold Looks', 'Silk & Satin', 'Studio'];
  const exclusiveItems = models.slice(0, 12).map((m, idx) => ({
    id: `ex-${idx + 1}`,
    title: `${m.name} — Exclusive Set`,
    category: exclusiveCats[idx % exclusiveCats.length],
    photos: m.photoCount + 8,
    image: m.image
  }));

  window.BABES_DATA = {
    brand: {
      name: 'BABESINCHENAI',
      tagline: "Chennai's Premium Companion Directory",
      phone: '+91 98765 43210',
      phoneRaw: '919876543210',
      email: 'support@babesinchennai.com',
      telegram: '@BabesinChennai',
      location: 'Chennai, Tamil Nadu, India',
      logo: 'assets/logo.png'
    },

    heroSlides: [
      {
        kicker: "CHENNAI'S PREMIUM DIRECTORY • VERIFIED PROFILES",
        title: 'BABESINCHENAI',
        subtitle: 'Verified Chennai models, discreet booking, genuine profiles.',
        ctaText: 'Explore Models →',
        ctaHref: 'models.html',
        image: 'assets/models/profile-01.webp'
      },
      {
        kicker: 'HANDPICKED • 100% DISCREET',
        title: 'Glamour Models',
        subtitle: 'Explore 40+ Verified Profiles & Private Concierge Bookings',
        ctaText: 'Browse All Models →',
        ctaHref: 'models.html',
        image: 'assets/models/profile-02.webp'
      },
      {
        kicker: 'MEMBERS ONLY',
        title: 'Exclusive Collections',
        subtitle: 'Handpicked, Verified & Glamorous Independent Models in Chennai',
        ctaText: 'Unlock Exclusive →',
        ctaHref: 'exclusive.html',
        image: 'assets/models/profile-03.webp'
      }
    ],

    models,
    exclusiveItems
  };
})();
