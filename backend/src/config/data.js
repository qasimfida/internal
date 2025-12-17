import EventConst from "../consts/event.const.js";
import TicketConst from "../consts/ticket.const.js";
import ArrayUtils from "../utils/array.utils.js";

const DummyData = {};

function getRandomDateInWeekRange() {
  // Current date (or any fixed starting point)
  const startDate = new Date();

  // 7 days in milliseconds (7 days * 24 hours * 60 minutes * 60 seconds * 1000 milliseconds)
  const oneWeekInMs = 7 * 24 * 60 * 60 * 1000;

  // Generate a random number between 0 and 7 days in milliseconds
  const randomTimeOffset = Math.random() * oneWeekInMs;

  // Create a new date by adding the random offset to the start date
  const randomDate = new Date(startDate.getTime() + randomTimeOffset);

  // Return the date in ISO 8601 format (the desired format)
  return randomDate.toISOString();
}

DummyData.locations = [
  {
    address: {
      query: "123 Silicon Alley, San Francisco, CA 94105, USA",
      line1: "123 Silicon Alley",
      line2: "",
      locality: "San Francisco",
      region: "CA",
      zip: "94105",
      country: "USA",
    },
    coordinates: [-122.4009, 37.7923],
    phoneNumber: {
      country_code: "+1",
      number: "415-555-1234",
    },
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7I",
  },
  {
    address: {
      query: "456 Greenway Blvd, Portland, OR 97209, USA",
      line1: "456 Greenway Blvd",
      line2: "",
      locality: "Portland",
      region: "OR",
      zip: "97209",
      country: "USA",
    },
    coordinates: [-122.6765, 45.5231],
    phoneNumber: {
      country_code: "+1",
      number: "503-555-6789",
    },
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7b",
  },
  {
    address: {
      query: "789 Art Street, New York, NY 10001, USA",
      line1: "789 Art Street",
      address_line_two: "",
      locality: "New York",
      region: "NY",
      zip: "10001",
      country: "USA",
    },
    coordinates: [-74.006, 40.7128],
    phoneNumber: {
      country_code: "+1",
      number: "212-555-4567",
    },
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7c",
  },
  {
    address: {
      query: "101 Wellness Way, Austin, TX 73301, USA",
      line1: "101 Wellness Way",
      address_line_two: "",
      locality: "Austin",
      region: "TX",
      zip: "73301",
      country: "USA",
    },
    coordinates: [-97.7431, 30.2672],
    phoneNumber: {
      country_code: "+1",
      number: "512-555-2345",
    },
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7d",
  },
  {
    address: {
      query: "202 Knowledge Ave, Boston, MA 02108, USA",
      line1: "202 Knowledge Ave",
      address_line_two: "",
      locality: "Boston",
      region: "MA",
      zip: "02108",
      country: "USA",
    },
    coordinates: [-71.0589, 42.3601],
    phoneNumber: {
      country_code: "+1",
      number: "617-555-8901",
    },
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7e",
  },
];

DummyData.organizations = [
  {
    _created_by: "",
    name: "Tech Innovators",
    description:
      "A group of tech enthusiasts pushing the boundaries of innovation.",
    website: "https://www.techinnovators.com",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    image:
      "https://plus.unsplash.com/premium_photo-1661398825664-775c02e30173?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b3JnYW5pemF0aW9ufGVufDB8fDB8fHww",
    facebookID: "techinnovators",
    instagramID: "tech.innovators",
    twitterID: "TechInnovators",
    status: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    name: "Green Earth",
    description:
      "Dedicated to promoting sustainable living and environmental awareness.",
    website: "https://www.greenearth.org",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    image:
      "https://media.istockphoto.com/id/1396681877/photo/chief-physician-talking-with-his-team-during-a-meeting-in-a-hospital.webp?b=1&s=170667a&w=0&k=20&c=xJv2TBYPkzJxb4Lzi8FJPAuoIeVsVSjfiwr92gfzdH8=",
    facebookID: "greenearth",
    instagramID: "green.earth.org",
    twitterID: "GreenEarthOrg",
    status: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    name: "Art Connect",
    description: "Bridging the gap between artists and art lovers worldwide.",
    website: "https://www.artconnect.com",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    image:
      "https://plus.unsplash.com/premium_photo-1661333528586-e96c4649bfad?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzaW5lc3MlMjB0cmFpbmluZ3xlbnwwfHwwfHx8MA%3D%3D",
    facebookID: "artconnect",
    instagramID: "art.connect",
    twitterID: "ArtConnectNYC",
    status: false,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    name: "Health First",
    description: "Promoting healthy living through education and resources.",
    website: "https://www.healthfirst.org",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    image:
      "https://media.istockphoto.com/id/1312139041/photo/learning-on-the-job.webp?b=1&s=170667a&w=0&k=20&c=atR4O706RgAUh6U7SLz4-o6iDqdbHCeVLQTI3NxjL-Y=",
    facebookID: "healthfirst",
    instagramID: "health.first",
    twitterID: "Health1stOrg",
    status: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    name: "EduWorld",
    description: "Global platform for sharing educational resources and tools.",
    website: "https://www.eduworld.net",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    image:
      "https://media.istockphoto.com/id/1454530386/photo/successful-partnership.webp?b=1&s=170667a&w=0&k=20&c=mkkQldtg_KXyzkfZQtI6cOLN12ywGNCqdoxuTckiQ60=",
    facebookID: "eduworld",
    instagramID: "edu.world",
    twitterID: "EduWorldGlobal",
    status: false,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

DummyData.users = [
  {
    name: "Liam Trampota",
    email: "liam@gmail.com",
    phone: "+1-212-555-7890",
    dob: "1985-06-15T00:00:00.000Z",
    type: "user",
    password: "Password@1234",
    status: true,
    bio: "Liam Trampota is a dedicated user from New York City, born on June 15, 1985. He enjoys technology and exploring new gadgets. His proactive approach to life keeps him updated with the latest trends. When he's not working, Liam loves spending time outdoors, especially hiking and biking.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Qasim F",
    email: "qasim@gmail.com",
    phone: "+1-415-555-1234",
    dob: "1990-02-20T00:00:00.000Z",
    type: "admin",
    password: "Password@1234",
    status: true,
    bio: "Qasim F is an experienced admin based in San Francisco, born on February 20, 1990. With a strong background in IT management, he ensures smooth operations and system security. Outside of work, Qasim is passionate about photography and often spends weekends capturing the beauty of the Bay Area.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Dan Letterio",
    email: "dan@gmail.com",
    phone: "+1-312-555-9876",
    dob: "1978-11-05T00:00:00.000Z",
    type: "user",
    password: "Password@1234",
    status: true,
    bio: "Dan Letterio is a long-time user from Chicago, born on November 5, 1978. With a love for classic cars and vintage motorcycles, Dan is often found restoring old vehicles in his garage. His technical know-how extends beyond mechanics, as he is also an avid DIY enthusiast and a frequent contributor to community projects.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Nazmul Huda",
    email: "nazmul@gmail.com",
    phone: "+1-646-555-3456",
    dob: "1995-04-12T00:00:00.000Z",
    type: "user",
    password: "Password@1234",
    status: true,
    bio: "Nazmul Huda, born on April 12, 1995, is a dynamic user residing in New York City. He has a keen interest in digital media and enjoys exploring the latest developments in social platforms. Nazmul is also an aspiring musician, often performing at local venues in his free time.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "William Brown",
    email: "williambrown@example.com",
    phone: "+1-702-555-6543",
    dob: "1982-09-22T00:00:00.000Z",
    type: "admin",
    password: "Password@1234",
    status: true,
    bio: "William Brown, an admin born on September 22, 1982, lives in Las Vegas. He brings over two decades of experience in network administration and cybersecurity. William enjoys the fast-paced nature of his work and is always on the lookout for new challenges. When not managing systems, he loves playing poker and exploring the vibrant culture of Las Vegas.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

DummyData.venues = [
  {
    _created_by: "",
    _organization: "",
    venue_id: "",
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7I",
    title: "Sunset Garden",
    email: "sunset@gmail.com",
    phone: ArrayUtils.getOne(DummyData.locations).phoneNumber,
    description:
      "A beautiful open-air garden venue perfect for weddings and outdoor events.",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    capacity: 500,
    verified: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    venue_id: "",
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7b",
    title: "Downtown Loft",
    email: "downtown@gmail.com",
    phone: ArrayUtils.getOne(DummyData.locations).phoneNumber,
    description:
      "A chic, modern loft space in the heart of the city, ideal for corporate events and parties.",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    capacity: 100,
    verified: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    venue_id: "",
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7c",
    title: "Oceanview Terrace",
    email: "oceanview@gmail.com",
    phone: ArrayUtils.getOne(DummyData.locations).phoneNumber,
    description:
      "An elegant terrace venue overlooking the ocean, perfect for upscale events.",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    capacity: 200,
    verified: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    venue_id: "",
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7d",
    title: "Mountain Retreat",
    email: "mountain@gmail.com",
    phone: ArrayUtils.getOne(DummyData.locations).phoneNumber,
    description:
      "A cozy, rustic retreat in the mountains, ideal for intimate gatherings and retreats.",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    capacity: 300,
    verified: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    venue_id: "",
    google_place_id: "ChIJZa6AuZGAhYAR6YFf1yLJb7e",
    title: "City Conference Center",
    email: "conference@gmail.com",
    phone: ArrayUtils.getOne(DummyData.locations).phoneNumber,
    description:
      "A state-of-the-art conference center in the city, suitable for large conventions and seminars.",
    address: ArrayUtils.getOne(DummyData.locations).address,
    location: ArrayUtils.getOne(DummyData.locations).coordinates,
    capacity: 400,
    verified: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

DummyData.events = [
  {
    _created_by: "",
    _organization: "",
    event_id: "",
    event_status: ArrayUtils.getOne(Object.values(EventConst.event_status)),

    // Event Details
    title: "Rock the Night",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Join us for an electrifying night of rock music.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Rock Events Co.",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Summer Beats",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Celebrate summer with the hottest beats.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "SummerFest Inc.",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Tech Innovations 2024",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Explore the latest in technology and innovation.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Tech Innovators Ltd.",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Shakespeare in the Park",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Experience the timeless works of Shakespeare under the open sky.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Theater Group",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Enhance your photography skills with hands-on training from a professional photographer.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "PhotoPro Studios",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),

    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Join us for an in-depth photography masterclass with expert trainers.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "City Photography Club",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Master the art of photography with personalized instruction.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Visionary Photography",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Learn photography techniques from seasoned professionals.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "LensMasters",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Capture stunning photos with expert guidance.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "PhotoVision",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Explore advanced photography techniques in this hands-on workshop.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Creative Lens",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Elevate your photography skills with this comprehensive masterclass.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "ProPhoto Academy",
    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing

    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description: "Hands-on training with professional photographers.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Focus Point",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description: "A day dedicated to mastering photography.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Snapshot Media",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Take your photography skills to the next level with our expert guidance.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "PixelPerfect",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _created_by: "",
    _organization: "",
    event_id: "",

    // Event Details
    title: "Photography Masterclass",
    type: ArrayUtils.getOne(EventConst.types),
    description:
      "Join our Photography Masterclass and enhance your skills with professional advice.",
    privacy: ArrayUtils.getOne(Object.values(EventConst.privacy)),
    _venue: "",
    artists: [],
    genre: ArrayUtils.getMany(Object.values(EventConst.genres)),
    presented_by: "Capture Collective",

    // Timeline
    timezone: ArrayUtils.getOne(Object.values(EventConst.timezones)),
    announcement: getRandomDateInWeekRange(),
    event_start: getRandomDateInWeekRange(),
    event_end: getRandomDateInWeekRange(),

    // Lineups
    door_open: getRandomDateInWeekRange(),
    lineup: [],

    // Images
    images: [],

    // Ticketing
    age_limit: ArrayUtils.getOne([15, 16, 17, 18, 19, 20]),
    re_entry_allowed: true,
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    ticket_limit_per_user: ArrayUtils.getOne([4, 5, 6]),
    _ticket_tiers: [],

    //Settings
    internal_notes: "Event details are subject to change.",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

DummyData.artists = [
  {
    name: "The Rolling Stones",
    spotify_id: "4nDoR6B6s4I5ue82DhoUy4",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Adele",
    spotify_id: "4dp3R2aIc2dcw3M0u8kE64",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Drake",
    spotify_id: "3TVXtAsR1Inumwj472S9r4",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Beyoncé",
    spotify_id: "6vWDO969PvNqNYHIOW5v0m",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Coldplay",
    spotify_id: "4fkJ1R6Elgjf9w0w6nZs59",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Taylor Swift",
    spotify_id: "06HL4z0CvFAxyc27GXpf02",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Kanye West",
    spotify_id: "5K4W6rqBFWDnAN6F6Q6w7g",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Billie Eilish",
    spotify_id: "6c7QfBnmTsPzT7AlUwM2cn",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Post Malone",
    spotify_id: "6rqhFgbbKwnb9MLmUQDhG6",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    name: "Ed Sheeran",
    spotify_id: "6eUKZXaKkcviH0KuTt5_4p",
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

DummyData.ticketTiers = [
  {
    _event: "",
    name: "VIP",
    description: "Exclusive access to VIP area and amenities.",
    quantity: 100,
    privacy: ArrayUtils.getOne(Object.values(TicketConst.privacy)),
    redemption_code: "",
    type: ArrayUtils.getOne(Object.values(TicketConst.types)),
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    price: 150,
    start_availability: getRandomDateInWeekRange(),
    end_availability: getRandomDateInWeekRange(),
    limit_purchase_quantity: 4,
    disable_ticket: false,
    require_approval: false,
    password_protected: false,
    activation_window: {
      start_time: new Date("2024-06-01T09:00:00Z"),
      end_time: new Date("2024-07-01T18:00:00Z"),
    },
    active: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _event: "",
    name: "General Admission",
    description: "Standard entry to the event.",
    quantity: 200,
    privacy: ArrayUtils.getOne(Object.values(TicketConst.privacy)),
    redemption_code: "",
    type: ArrayUtils.getOne(Object.values(TicketConst.types)),
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    price: 100,
    start_availability: getRandomDateInWeekRange(),
    end_availability: getRandomDateInWeekRange(),
    limit_purchase_quantity: 4,
    disable_ticket: false,
    require_approval: false,
    password_protected: false,
    activation_window: {
      start_time: new Date("2024-06-01T09:00:00Z"),
      end_time: new Date("2024-07-01T18:00:00Z"),
    },
    active: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _event: "",
    name: "Early Bird",
    description: "Special discounted price for early bird tickets.",
    quantity: 300,
    privacy: ArrayUtils.getOne(Object.values(TicketConst.privacy)),
    redemption_code: "",
    type: ArrayUtils.getOne(Object.values(TicketConst.types)),
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    price: 80,
    start_availability: getRandomDateInWeekRange(),
    end_availability: getRandomDateInWeekRange(),
    limit_purchase_quantity: 4,
    disable_ticket: false,
    require_approval: false,
    password_protected: false,
    activation_window: {
      start_time: new Date("2024-06-01T09:00:00Z"),
      end_time: new Date("2024-07-01T18:00:00Z"),
    },
    active: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _event: "",
    name: "Student Discount",
    description: "Discounted tickets for students.",
    quantity: 400,
    privacy: ArrayUtils.getOne(Object.values(TicketConst.privacy)),
    redemption_code: "",
    type: ArrayUtils.getOne(Object.values(TicketConst.types)),
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    price: 60,
    start_availability: getRandomDateInWeekRange(),
    end_availability: getRandomDateInWeekRange(),
    limit_purchase_quantity: 4,
    disable_ticket: false,
    require_approval: false,
    password_protected: false,
    activation_window: {
      start_time: new Date("2024-06-01T09:00:00Z"),
      end_time: new Date("2024-07-01T18:00:00Z"),
    },
    active: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
  {
    _event: "",
    name: "Free Entry",
    description: "Free entry to the event.",
    quantity: 400,
    privacy: ArrayUtils.getOne(Object.values(TicketConst.privacy)),
    redemption_code: "",
    type: ArrayUtils.getOne(Object.values(TicketConst.types)),
    currency: ArrayUtils.getOne(Object.values(EventConst.currencies)),
    price: 50,
    start_availability: getRandomDateInWeekRange(),
    end_availability: getRandomDateInWeekRange(),
    limit_purchase_quantity: 4,
    disable_ticket: false,
    require_approval: false,
    password_protected: false,
    activation_window: {
      start_time: getRandomDateInWeekRange(),
      end_time: getRandomDateInWeekRange(),
    },
    active: true,
    createdAt: getRandomDateInWeekRange(),
    updatedAt: getRandomDateInWeekRange(),
  },
];

export default DummyData;
