import type { LucideIcon } from "lucide-react";
import {
  Baby,
  BookOpen,
  CalendarDays,
  Cross,
  Globe2,
  HandHeart,
  HeartHandshake,
  House,
  Landmark,
  Mail,
  MapPin,
  Music4,
  Phone,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type HeroSlide = {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  ctaHref: string;
  secondary: string;
  secondaryHref: string;
  highlight: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type MinistryItem = {
  title: string;
  description: string;
  audience: string;
  image: string;
  icon: LucideIcon;
};

export type EventItem = {
  day: string;
  month: string;
  title: string;
  description: string;
  time: string;
  location: string;
};

export type SermonItem = {
  title: string;
  speaker: string;
  scripture: string;
  description: string;
  image: string;
};

export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Sermons", href: "/sermons" },
  { label: "Contact", href: "/contact" },
];

export const churchInfo = {
  name: "BPF Gospel Square",
  city: "Ameerpet, Hyderabad",
  tagline: "Transforming lives through God's love in Hyderabad.",
  description:
    "We are a welcoming Christian community devoted to worship, discipleship, prayer, and joyful service in the heart of Hyderabad.",
  address:
    "Plot 18, Grace Arcade, Ameerpet Main Road, Hyderabad, Telangana 500016",
  phone: "+91 98480 12345",
  email: "hello@bpfsquarechurch.org",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Ameerpet%20Hyderabad&z=14&output=embed",
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/banners/sunrise-city.svg",
    eyebrow: "Sunday Gathering",
    title: "Worship. Grow. Serve.",
    description:
      "A Christ-centered church family in Hyderabad where faith becomes lived, shared, and joyful.",
    cta: "Plan Your Visit",
    ctaHref: "/contact",
    secondary: "Watch Sermons",
    secondaryHref: "/sermons",
    highlight: "This Sunday: Resurrection Hope Series",
  },
  {
    image: "/banners/community-prayer.svg",
    eyebrow: "Prayer & Community",
    title: "Belong To A Hope-Filled Community.",
    description:
      "Find friendships, prayer support, and meaningful spaces to follow Jesus with others.",
    cta: "Explore Ministries",
    ctaHref: "/ministries",
    secondary: "About Our Church",
    secondaryHref: "/about",
    highlight: "Midweek Prayer Circle: Wednesday at 7:00 PM",
  },
  {
    image: "/banners/evening-worship.svg",
    eyebrow: "Next Generation",
    title: "Raise A Hallelujah Over Hyderabad.",
    description:
      "From children to young adults, we equip every generation to worship boldly and serve well.",
    cta: "See Events",
    ctaHref: "/events",
    secondary: "Contact Us",
    secondaryHref: "/contact",
    highlight: "Youth Worship Night: May 25 at 6:00 PM",
  },
];

export const homePillars: FeatureItem[] = [
  {
    title: "Worship",
    description: "Join us in lifting our hearts to God with reverence and joy.",
    icon: UsersRound,
  },
  {
    title: "Grow",
    description:
      "Be transformed through Scripture, prayer, and shared discipleship.",
    icon: BookOpen,
  },
  {
    title: "Serve",
    description:
      "Live the gospel by serving families, students, and neighbors with love.",
    icon: HandHeart,
  },
  {
    title: "Hyderabad",
    description:
      "Carry hope into the city with practical care and faithful presence.",
    icon: Globe2,
  },
];

export const aboutHighlights: FeatureItem[] = [
  {
    title: "Bible-Centered",
    description:
      "Every gathering is shaped by Scripture and the hope of the gospel.",
    icon: BookOpen,
  },
  {
    title: "Christ-Focused",
    description:
      "We want every ministry, sermon, and conversation to point to Jesus.",
    icon: Cross,
  },
  {
    title: "People-Oriented",
    description:
      "We care deeply about families, students, seniors, and first-time guests.",
    icon: HeartHandshake,
  },
  {
    title: "City Impact",
    description:
      "We pursue the flourishing of Hyderabad through prayer and compassionate service.",
    icon: Landmark,
  },
  {
    title: "Prayer-Led",
    description:
      "From Sunday ministry to weekday prayer circles, we seek God's direction together in every season.",
    icon: Sparkles,
  },
];

export const serviceTimes = [
  { name: "English Celebration", time: "8:00 AM" },
  { name: "Telugu Worship", time: "10:00 AM" },
  { name: "Evening Prayer Gathering", time: "6:00 PM" },
];

export const aboutStats = [
  { label: "Weekly gatherings", value: "6+" },
  { label: "Prayer circles", value: "12" },
  { label: "Volunteer teams", value: "9" },
  { label: "Families connected", value: "180+" },
];

export const ministries: MinistryItem[] = [
  {
    title: "Kids Ministry",
    description:
      "Safe, joyful spaces where children discover the love of Jesus through songs, stories, and guided prayer.",
    audience: "Children ages 4-12",
    image: "/banners/community-prayer.svg",
    icon: Baby,
  },
  {
    title: "Youth Ministry",
    description:
      "Prayer nights, friendships, mentoring, and honest discipleship for students and young adults.",
    audience: "Teens and college students",
    image: "/banners/evening-worship.svg",
    icon: Sparkles,
  },
  {
    title: "Women's Fellowship",
    description:
      "Encouraging women through Bible study, prayer, pastoral care, and community support.",
    audience: "Women of every life stage",
    image: "/banners/sunrise-city.svg",
    icon: HeartHandshake,
  },
  {
    title: "Men's Discipleship",
    description:
      "Practical teaching, accountability, and conversations on faithful leadership in home and work.",
    audience: "Working professionals and fathers",
    image: "/illustrations/service-night.svg",
    icon: UserRound,
  },
  {
    title: "Worship Team",
    description:
      "Musicians and vocalists serving the church with musical excellence and spiritual humility.",
    audience: "Singers and instrumentalists",
    image: "/banners/evening-worship.svg",
    icon: Music4,
  },
  {
    title: "Community Outreach",
    description:
      "Neighborhood prayer walks, meal support, and care initiatives for people in need across the city.",
    audience: "Open to volunteers",
    image: "/banners/community-prayer.svg",
    icon: House,
  },
];

export const events: EventItem[] = [
  {
    day: "25",
    month: "MAY",
    title: "Youth Worship Night",
    description:
      "An evening of worship, testimony, and prayer for students and young professionals.",
    time: "Sunday, 6:00 PM",
    location: "Main Auditorium, BPF Gospel Square",
  },
  {
    day: "02",
    month: "JUN",
    title: "Baptism Sunday",
    description:
      "Celebrate new life in Christ as families gather around the water and hear powerful stories of faith.",
    time: "Sunday, 10:00 AM",
    location: "Worship Hall, Ameerpet Campus",
  },
  {
    day: "16",
    month: "JUN",
    title: "Family Fellowship Dinner",
    description:
      "Shared meals, encouraging conversations, and laughter for every generation in our church family.",
    time: "Saturday, 7:00 PM",
    location: "Community Hall, Grace Arcade",
  },
  {
    day: "30",
    month: "JUN",
    title: "Outreach Saturday",
    description:
      "Join our volunteer teams as we serve nearby neighborhoods with prayer, food distribution, and personal care.",
    time: "Saturday, 8:30 AM",
    location: "Ameerpet Metro Area",
  },
  {
    day: "07",
    month: "JUL",
    title: "Women's Prayer Breakfast",
    description:
      "A relaxed morning for worship, testimony, and strengthening friendships among women in the church.",
    time: "Saturday, 8:00 AM",
    location: "Fellowship Lounge",
  },
  {
    day: "14",
    month: "JUL",
    title: "Leadership Development Workshop",
    description:
      "Training for ministry leaders on shepherding, communication, hospitality, and team care.",
    time: "Sunday, 4:00 PM",
    location: "Training Room, BPF Gospel Square",
  },
];

export const sermons: SermonItem[] = [
  {
    title: "Walking by Faith",
    speaker: "Pastor Daniel Samuel",
    scripture: "Hebrews 11:1-6",
    description:
      "A message on trusting God with courage and steadiness in uncertain seasons.",
    image: "/banners/evening-worship.svg",
  },
  {
    title: "The Power of Prayer",
    speaker: "Pastor John Praveen",
    scripture: "Philippians 4:6-7",
    description:
      "How consistent prayer reshapes our hearts and strengthens the life of the church.",
    image: "/banners/community-prayer.svg",
  },
  {
    title: "Living as God's People",
    speaker: "Pastor Daniel Samuel",
    scripture: "1 Peter 2:9-12",
    description:
      "A practical invitation to reflect Christ in our homes, workplaces, and neighborhoods.",
    image: "/banners/sunrise-city.svg",
  },
  {
    title: "Hope for the Weary",
    speaker: "Guest Speaker Grace Matthew",
    scripture: "Matthew 11:28-30",
    description:
      "Jesus welcomes the tired, the burdened, and the searching with deep compassion.",
    image: "/illustrations/service-night.svg",
  },
];

export const contactDetails: ContactDetail[] = [
  {
    label: "Visit Us",
    value: churchInfo.address,
    icon: MapPin,
  },
  {
    label: "Call Us",
    value: churchInfo.phone,
    href: `tel:${churchInfo.phone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "Email Us",
    value: churchInfo.email,
    href: `mailto:${churchInfo.email}`,
    icon: Mail,
  },
  {
    label: "Service Times",
    value: "Sunday 8:00 AM, 10:00 AM, 6:00 PM",
    icon: CalendarDays,
  },
];

export const footerQuickLinks = navLinks;
export const featuredSermon = sermons[0];
export const previewMinistries = ministries.slice(0, 3);
export const previewEvents = events.slice(0, 3);
export const previewSermons = sermons.slice(0, 3);
export const homeVerse = {
  text: "For where two or three gather in my name, there am I with them.",
  reference: "Matthew 18:20",
};
export const pageHeroEyebrows = {
  about: "About BPF Gospel Square",
  ministries: "Ministries",
  events: "Upcoming Events",
  sermons: "Latest Sermons",
  contact: "Contact Us",
};
