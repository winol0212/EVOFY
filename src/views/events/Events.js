import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, Avatar, Box, Button, Card, CardActions, CardContent, CardMedia, Chip,
  Divider, Grid, IconButton, InputAdornment, LinearProgress, MenuItem, Table, TableBody, TableCell,
  Switch, TableHead, TableRow, TextField, Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import SearchIcon from "@mui/icons-material/Search";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { QRCodeSVG } from "qrcode.react";
import img1 from "../../assets/images/blog/blog-img1.jpg";
import img2 from "../../assets/images/blog/blog-img2.jpg";
import img3 from "../../assets/images/blog/blog-img3.jpg";
import img5 from "../../assets/images/big/img5.jpg";
import img6 from "../../assets/images/big/img6.jpg";
import img7 from "../../assets/images/big/img7.jpg";
import socialbg from "../../assets/images/big/socialbg.jpg";
import blogBg from "../../assets/images/backgrounds/blog-bg.jpg";
import blogBg2 from "../../assets/images/backgrounds/blog-bg2.jpg";
import detailImg from "../../assets/images/backgrounds/detail-img.jpg";
import profileBg from "../../assets/images/backgrounds/profilebg.jpg";
import bgU1 from "../../assets/images/backgrounds/u1.jpg";
import bgU2 from "../../assets/images/backgrounds/u2.jpg";
import bgU3 from "../../assets/images/backgrounds/u3.jpg";
import bgU4 from "../../assets/images/backgrounds/u4.jpg";
import prd1 from "../../assets/images/big/prd1.jpg";
import prd4 from "../../assets/images/big/prd4.jpg";

const CATEGORIES = ["Tech", "Cultural", "Sports", "Workshop", "College", "Music"];

export const toast = (message) => {
  window.dispatchEvent(new CustomEvent("evofy-toast", { detail: message }));
};

/* ---------------- Demo auth (user + admin) ---------------- */
export const DEMO_USER = { name: "Demo User", email: "demo@evofy.app", password: "evofy123", role: "user" };
export const ADMIN_USER = { name: "Evofy Admin", email: "admin@evofy.app", password: "admin123", role: "admin" };
export const DEMO_ACCOUNTS = [DEMO_USER, ADMIN_USER];
const SESSION_KEY = "evofy-session";
const loadEarly = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};
const saveEarly = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
export const accountFor = (email) =>
  DEMO_ACCOUNTS.find((a) => a.email === String(email || "").trim().toLowerCase()) || null;
export const effectivePassword = (account) =>
  loadEarly("evofy-passwords", {})[account.email] || account.password;
export const getProfile = (email) => {
  const account = accountFor(email) || DEMO_USER;
  const saved = loadEarly("evofy-profile", {})[account.email] || {};
  return {
    name: saved.name || account.name,
    bio: saved.bio || (account.role === "admin"
      ? "Keeping Evofy events, users and communities running smoothly."
      : "MCA student exploring events, tech and data analytics in Mangaluru."),
    location: saved.location || "Mangaluru, Karnataka",
    memberSince: saved.memberSince || "December 2026",
  };
};
export const getSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) return { name: getProfile(DEMO_USER.email).name, email: DEMO_USER.email, role: "user" }; // first visit: signed in as demo user
    if (raw === "out") return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.email) return null;
    const account = accountFor(parsed.email);
    return {
      name: getProfile(parsed.email).name,
      email: parsed.email,
      role: account ? account.role : (parsed.role || "user"),
    };
  } catch { return { name: DEMO_USER.name, email: DEMO_USER.email, role: "user" }; }
};
const notifyAuth = () => window.dispatchEvent(new CustomEvent("evofy-auth"));
export const loginDemo = (email, password) => {
  const account = accountFor(email);
  if (account && password === effectivePassword(account)) {
    saveEarly(SESSION_KEY, { name: getProfile(account.email).name, email: account.email, role: account.role });
    notifyAuth();
    return account;
  }
  return false;
};
export const logoutDemo = () => {
  try { localStorage.setItem(SESSION_KEY, "out"); } catch {}
  notifyAuth();
};
export const updateProfile = (fields) => {
  const session = getSession();
  if (!session) return;
  const all = loadEarly("evofy-profile", {});
  all[session.email] = { ...getProfile(session.email), ...fields };
  saveEarly("evofy-profile", all);
  saveEarly(SESSION_KEY, { name: all[session.email].name, email: session.email, role: session.role });
  notifyAuth();
};
export const changePassword = (current, next) => {
  const session = getSession();
  if (!session) return "Not signed in.";
  const account = accountFor(session.email);
  if (!account || current !== effectivePassword(account)) return "Current password is incorrect.";
  if (!next || next.length < 6) return "New password must be at least 6 characters.";
  const all = loadEarly("evofy-passwords", {});
  all[session.email] = next;
  saveEarly("evofy-passwords", all);
  return "";
};
export const resetPassword = () => {
  const session = getSession();
  if (!session) return;
  const all = loadEarly("evofy-passwords", {});
  delete all[session.email];
  saveEarly("evofy-passwords", all);
};

const SEED = [
  { id: "e1", title: "HackMangaluru 2026 — 24 Hour Hackathon", category: "Tech", date: "2027-01-16", time: "9:00 AM", venue: "St. Agnes College, Mangaluru", description: "Build, pitch and demo in 24 hours. Teams of 2–4, mentors from local startups, prizes for the top three hacks.", attendees: 342, likes: 218, rating: 4.9, image: img1, organizer: "MCA Department", capacity: 400, price: 299, featured: true, agenda: ["9:00 AM — Registration & team formation", "10:00 AM — Hacking begins", "4:00 PM — Mentor rounds", "Next day 10:00 AM — Demos & prizes"] },
  { id: "e2", title: "Coastal Cultural Fest — Nritya 2027", category: "Cultural", date: "2027-02-05", time: "10:00 AM", venue: "St. Aloysius College Auditorium", description: "Dance, music, fashion walk and street play competitions celebrating Tulu Nadu culture.", attendees: 860, likes: 540, rating: 4.8, image: img2, organizer: "Cultural Committee", capacity: 1000, price: 149, featured: true, agenda: ["10:00 AM — Inauguration", "11:00 AM — Group dance", "2:00 PM — Street play", "5:00 PM — Fashion walk & results"] },
  { id: "e3", title: "Data Analytics with Python Workshop", category: "Workshop", date: "2027-01-23", time: "9:30 AM", venue: "PG Computer Lab, St. Agnes College", description: "Hands-on session on Pandas, SQL and Tableau dashboards with a real retail dataset. Bring your laptop.", attendees: 128, likes: 164, rating: 4.9, image: img3, organizer: "Data Science Club", capacity: 150, price: 0, agenda: ["9:30 AM — Python & Pandas basics", "11:00 AM — SQL for analysis", "1:30 PM — Tableau dashboards", "3:30 PM — Mini project & certificates"] },
  { id: "e4", title: "Inter-College Cricket Tournament", category: "Sports", date: "2027-02-12", time: "8:00 AM", venue: "Nehru Maidan, Mangaluru", description: "T20 knockout tournament between 16 colleges from Dakshina Kannada. Registrations open for squads of 15.", attendees: 415, likes: 301, rating: 4.7, image: img5, organizer: "Sports Council", capacity: 600, price: 0, agenda: ["8:00 AM — Team reporting", "9:00 AM — League matches", "2:00 PM — Semi-finals", "5:30 PM — Final & trophy"] },
  { id: "e5", title: "React & Modern Web Dev Bootcamp", category: "Tech", date: "2027-01-30", time: "10:00 AM", venue: "Innovation Hub, Kadri", description: "Two-day bootcamp: React hooks, routing, Material UI and deploying your first full-stack app.", attendees: 203, likes: 187, rating: 4.8, image: img6, organizer: "DevMangaluru", capacity: 250, price: 499, agenda: ["Day 1 — React hooks & routing", "Day 1 — Material UI design", "Day 2 — APIs & deployment", "Day 2 — Project showcase"] },
  { id: "e6", title: "Beach Cleanup & Awareness Drive", category: "College", date: "2027-01-10", time: "6:30 AM", venue: "Panambur Beach", description: "Join NSS volunteers for a sunrise beach cleanup followed by a plastic-awareness talk.", attendees: 176, likes: 142, rating: 4.6, image: img7, organizer: "NSS Unit", capacity: 300, price: 0, agenda: ["6:30 AM — Assembly & gloves distribution", "7:00 AM — Cleanup drive", "9:00 AM — Plastic-awareness talk", "9:45 AM — Group photo & refreshments"] },
  { id: "e7", title: "Yakshagana Night — Bayalata", category: "Cultural", date: "2027-02-20", time: "6:00 PM", venue: "Town Hall, Mangaluru", description: "A traditional Yakshagana performance with live chende and maddale, open to all students.", attendees: 520, likes: 388, rating: 4.9, image: socialbg, organizer: "Heritage Club", capacity: 700, price: 199, agenda: ["6:00 PM — Doors open", "6:30 PM — Poorvaranga", "7:30 PM — Main prasanga", "10:00 PM — Mangalam"] },
  { id: "e8", title: "Career Fair & Internship Expo", category: "College", date: "2027-02-27", time: "9:00 AM", venue: "St. Agnes College Main Hall", description: "Meet 25+ companies hiring interns in data analytics, web development and IT support.", attendees: 640, likes: 402, rating: 4.7, image: img2, organizer: "Placement Cell", capacity: 800, price: 0, featured: true, agenda: ["9:00 AM — Registration", "10:00 AM — Company stalls open", "1:00 PM — Resume review desk", "3:00 PM — On-the-spot interviews"] },
  { id: "e9", title: "Acoustic Evening — Open Mic", category: "Music", date: "2027-01-18", time: "5:30 PM", venue: "Café by the Coast, Bejai", description: "Open mic for singers and instrumentalists. Register to perform or just come and listen.", attendees: 94, likes: 121, rating: 4.5, image: img3, organizer: "Music Society", capacity: 120, price: 99, agenda: ["5:30 PM — Performer check-in", "6:00 PM — Open mic set 1", "7:30 PM — Open mic set 2", "9:00 PM — Jam session"] },
  { id: "e10", title: "AI & Machine Learning Summit", category: "Tech", date: "2026-11-14", time: "9:00 AM", venue: "Sahyadri College, Adyar", description: "Keynotes and demos on LLMs, computer vision and ML careers, with student project showcases.", attendees: 388, likes: 264, rating: 4.8, image: blogBg, organizer: "AI & ML Society", capacity: 420, price: 249, agenda: ["9:00 AM — Keynote: AI in 2026", "11:00 AM — LLM hands-on lab", "2:00 PM — Student project demos", "4:30 PM — Panel & networking"] },
  { id: "e11", title: "Tulu Theatre Evening — Rangabhoomi", category: "Cultural", date: "2026-11-21", time: "5:30 PM", venue: "Town Hall, Mangaluru", description: "Two celebrated Tulu plays by local theatre troupes, celebrating coastal storytelling.", attendees: 462, likes: 301, rating: 4.7, image: bgU1, organizer: "Cultural Committee", capacity: 550, price: 149, agenda: ["5:30 PM — Doors open", "6:00 PM — Play 1: Koti Chennaya", "7:45 PM — Interval & folk songs", "8:15 PM — Play 2 & felicitation"] },
  { id: "e12", title: "Sunrise Yoga & Fitness Fest", category: "Sports", date: "2026-11-28", time: "6:00 AM", venue: "Kadri Park, Mangaluru", description: "Guided yoga, zumba and a 3K fun walk for students and families. Mats provided.", attendees: 274, likes: 198, rating: 4.6, image: bgU2, organizer: "Fitness & Yoga Circle", capacity: 320, price: 0, agenda: ["6:00 AM — Sunrise yoga", "7:15 AM — Zumba session", "8:00 AM — 3K fun walk", "9:00 AM — Healthy breakfast stalls"] },
  { id: "e13", title: "UI/UX Design Sprint Workshop", category: "Workshop", date: "2026-12-05", time: "10:00 AM", venue: "Innovation Hub, Kadri", description: "Design a mobile app in a day: research, wireframes, Figma prototyping and usability testing.", attendees: 96, likes: 132, rating: 4.8, image: detailImg, organizer: "UI/UX Design Guild", capacity: 110, price: 349, agenda: ["10:00 AM — Design thinking basics", "11:30 AM — Wireframes in Figma", "2:00 PM — Prototype & test", "4:30 PM — Showcase & feedback"] },
  { id: "e14", title: "Winter Code Camp — Python Basics", category: "Tech", date: "2026-12-12", time: "9:30 AM", venue: "PG Computer Lab, St. Agnes College", description: "A beginner-friendly Python camp covering loops, functions, files and a mini project.", attendees: 141, likes: 176, rating: 4.9, image: img3, organizer: "DevMangaluru", capacity: 150, price: 0, agenda: ["9:30 AM — Python setup & basics", "11:00 AM — Functions & files", "1:30 PM — Mini project build", "3:30 PM — Demo & certificates"] },
  { id: "e15", title: "Christmas Carol & Choir Night", category: "Music", date: "2026-12-19", time: "6:30 PM", venue: "Milagres Church Hall, Hampankatta", description: "College choirs perform classic carols and contemporary Christmas arrangements.", attendees: 512, likes: 430, rating: 4.9, image: socialbg, organizer: "Classical Music Sabha", capacity: 600, price: 99, agenda: ["6:30 PM — Choir procession", "7:00 PM — Classic carols", "8:00 PM — Contemporary set", "9:00 PM — Community sing-along"] },
  { id: "e16", title: "Coastal Food Festival — Kudla Ruchi", category: "Cultural", date: "2026-12-27", time: "11:00 AM", venue: "Karavali Utsav Grounds, Lalbagh", description: "Neer dosa, kori rotti, ghee roast and 40+ coastal stalls with live cooking demos.", attendees: 1180, likes: 864, rating: 4.8, image: blogBg2, organizer: "Cultural Committee", capacity: 1500, price: 99, featured: true, agenda: ["11:00 AM — Festival opens", "12:30 PM — Live cooking demo", "4:00 PM — Eating contest", "7:00 PM — Folk music & closing"] },
  { id: "e17", title: "New Year Eve Beach Concert", category: "Music", date: "2026-12-30", time: "7:00 PM", venue: "Panambur Beach", description: "Local bands, DJ night and fireworks by the sea to welcome the new year.", attendees: 1420, likes: 1105, rating: 4.7, image: img7, organizer: "Music Society", capacity: 1600, price: 499, featured: true, agenda: ["7:00 PM — Opening bands", "9:00 PM — Headline concert", "11:00 PM — DJ set", "12:00 AM — Fireworks"] },
  { id: "e18", title: "Startup Pitch Day — Mangaluru Founders", category: "College", date: "2027-01-03", time: "10:00 AM", venue: "KEONICS IT Park, Derebail", description: "Twelve student startups pitch to angel investors and mentors from the coastal ecosystem.", attendees: 286, likes: 214, rating: 4.6, image: prd1, organizer: "Entrepreneurship Cell", capacity: 350, price: 0, agenda: ["10:00 AM — Founder pitches round 1", "12:00 PM — Investor panel", "2:00 PM — Pitches round 2", "4:00 PM — Awards & networking"] },
  { id: "e19", title: "Photography Walk — Old Mangaluru", category: "Cultural", date: "2027-01-06", time: "6:30 AM", venue: "Sultan Battery, Boloor", description: "Golden-hour photo walk through heritage streets, markets and the riverfront. All cameras welcome.", attendees: 88, likes: 154, rating: 4.8, image: bgU3, organizer: "Photography & Film Club", capacity: 100, price: 149, agenda: ["6:30 AM — Meet & briefing", "7:00 AM — Heritage street walk", "8:30 AM — Market photography", "9:30 AM — Review & coffee"] },
  { id: "e20", title: "Cloud & DevOps Masterclass", category: "Workshop", date: "2027-01-08", time: "9:00 AM", venue: "Infosys Campus, Mudipu", description: "Deploy real apps with Docker, CI/CD pipelines and cloud monitoring in this expert-led masterclass.", attendees: 231, likes: 196, rating: 4.8, image: img6, organizer: "DevMangaluru", capacity: 260, price: 599, agenda: ["9:00 AM — Cloud fundamentals", "11:00 AM — Docker & containers", "2:00 PM — CI/CD pipelines", "4:00 PM — Monitoring & Q&A"] },
  { id: "e21", title: "Inter-College Basketball League", category: "Sports", date: "2027-01-12", time: "4:00 PM", venue: "Mangala Stadium, Urwa", description: "Eight college teams battle in a floodlit evening basketball league.", attendees: 340, likes: 228, rating: 4.5, image: img5, organizer: "Sports Council", capacity: 500, price: 0, agenda: ["4:00 PM — Quarter-finals", "6:00 PM — Semi-finals", "8:00 PM — Final", "9:30 PM — Trophy ceremony"] },
  { id: "e22", title: "Excel to Insights — Data Workshop", category: "Workshop", date: "2027-01-14", time: "9:30 AM", venue: "Canara College, Kodialbail", description: "Pivot tables, dashboards and storytelling with data for commerce and MCA students.", attendees: 118, likes: 143, rating: 4.7, image: detailImg, organizer: "Data Science Club", capacity: 140, price: 199, agenda: ["9:30 AM — Data cleaning in Excel", "11:00 AM — Pivot tables & charts", "1:30 PM — Dashboard building", "3:30 PM — Present your insights"] },
  { id: "e23", title: "Battle of Bands — Coastal Clash", category: "Music", date: "2027-01-20", time: "5:00 PM", venue: "St. Aloysius College Ground", description: "Ten college bands, three rounds, one trophy. Rock, fusion and original compositions.", attendees: 690, likes: 512, rating: 4.8, image: img2, organizer: "Music Society", capacity: 800, price: 199, featured: true, agenda: ["5:00 PM — Round 1: covers", "7:00 PM — Round 2: originals", "8:30 PM — Finalists", "9:30 PM — Results & jam"] },
  { id: "e24", title: "Cybersecurity Awareness Conclave", category: "Tech", date: "2027-01-25", time: "9:00 AM", venue: "Yenepoya University, Deralakatte", description: "Ethical hacking demos, phishing defence and careers in cybersecurity with industry experts.", attendees: 356, likes: 287, rating: 4.7, image: blogBg, organizer: "AI & ML Society", capacity: 400, price: 299, agenda: ["9:00 AM — Threat landscape 2027", "11:00 AM — Live hacking demo", "2:00 PM — Defence lab", "4:00 PM — Careers panel"] },
  { id: "e25", title: "Blood Donation & Health Camp", category: "College", date: "2027-01-27", time: "9:00 AM", venue: "Father Muller Medical College, Kankanady", description: "Donate blood, get a free health screening and learn first-aid basics from medical staff.", attendees: 428, likes: 356, rating: 4.9, image: profileBg, organizer: "NSS Unit", capacity: 600, price: 0, agenda: ["9:00 AM — Registration & screening", "10:00 AM — Blood donation", "1:00 PM — First-aid workshop", "3:00 PM — Felicitation"] },
  { id: "e26", title: "Classical Dance Arangetram Showcase", category: "Cultural", date: "2027-02-02", time: "5:30 PM", venue: "Dr. TMA Pai Hall, KMC Attavar", description: "Bharatanatyam and Mohiniyattam performances by graduating students of coastal dance schools.", attendees: 298, likes: 241, rating: 4.9, image: bgU4, organizer: "Classical Music Sabha", capacity: 400, price: 249, agenda: ["5:30 PM — Invocation", "6:00 PM — Bharatanatyam recital", "7:30 PM — Mohiniyattam recital", "8:45 PM — Finale"] },
  { id: "e27", title: "Marathon Mangaluru — Coastal Run 10K", category: "Sports", date: "2027-02-08", time: "5:30 AM", venue: "Tannirbhavi Beach Road", description: "10K and 5K coastal run at sunrise with timing chips, medals and breakfast.", attendees: 920, likes: 640, rating: 4.8, image: img7, organizer: "Fitness & Yoga Circle", capacity: 1000, price: 399, featured: true, agenda: ["5:30 AM — Warm-up & flag-off 10K", "6:00 AM — Flag-off 5K", "7:30 AM — Finishers & medals", "8:30 AM — Prize distribution"] },
  { id: "e28", title: "Flutter App Development Workshop", category: "Workshop", date: "2027-02-15", time: "9:30 AM", venue: "Srinivas University, Mukka", description: "Build and publish a cross-platform mobile app with Flutter and Firebase in one day.", attendees: 164, likes: 171, rating: 4.7, image: img1, organizer: "DevMangaluru", capacity: 180, price: 449, agenda: ["9:30 AM — Flutter setup & widgets", "11:30 AM — Firebase integration", "2:00 PM — Build your app", "4:30 PM — Publish & demo"] },
  { id: "e29", title: "Sufi & Fusion Music Night", category: "Music", date: "2027-02-24", time: "6:30 PM", venue: "Ocean Pearl Hall, Navabharath Circle", description: "An evening of Sufi poetry, qawwali and Indo-fusion under the stars.", attendees: 374, likes: 318, rating: 4.8, image: socialbg, organizer: "Music Society", capacity: 450, price: 599, agenda: ["6:30 PM — Poetry recital", "7:15 PM — Qawwali set", "8:30 PM — Fusion finale", "9:30 PM — Closing"] },
  { id: "e30", title: "Research Paper Writing Bootcamp", category: "College", date: "2027-03-03", time: "10:00 AM", venue: "Mangaluru University, Konaje", description: "From idea to IEEE format: literature review, citations, plagiarism checks and submission tips.", attendees: 132, likes: 118, rating: 4.6, image: blogBg2, organizer: "Entrepreneurship Cell", capacity: 160, price: 0, agenda: ["10:00 AM — Choosing a topic", "11:30 AM — Literature review", "2:00 PM — Writing & citations", "4:00 PM — Submission clinic"] },
  { id: "e31", title: "Women in Tech — Coastal Conference", category: "Tech", date: "2027-03-10", time: "9:00 AM", venue: "St. Agnes College, Mangaluru", description: "Talks, mentorship circles and a project expo celebrating women in technology.", attendees: 445, likes: 389, rating: 4.9, image: prd4, organizer: "AI & ML Society", capacity: 500, price: 149, featured: true, agenda: ["9:00 AM — Opening keynote", "11:00 AM — Mentorship circles", "2:00 PM — Project expo", "4:30 PM — Awards"] },
  { id: "e32", title: "Annual Sports Day & Athletics Meet", category: "Sports", date: "2027-03-17", time: "8:00 AM", venue: "Mangala Stadium, Urwa", description: "Track, field and relay events with inter-department championship trophies.", attendees: 560, likes: 342, rating: 4.6, image: img5, organizer: "Sports Council", capacity: 800, price: 0, agenda: ["8:00 AM — March past", "9:00 AM — Track events", "1:00 PM — Field events", "4:30 PM — Relays & prizes"] },
];

const COMMUNITIES = [
  { name: "DevMangaluru", members: 2840, about: "Developers, hackathons and tech meetups across Mangaluru.", category: "Tech" },
  { name: "Data Science Club", members: 1120, about: "Python, SQL, dashboards and analytics workshops.", category: "Workshop" },
  { name: "Cultural Committee", members: 1965, about: "Fests, dance, drama and heritage events on campus.", category: "Cultural" },
  { name: "Sports Council", members: 1430, about: "Tournaments, trials and fitness drives.", category: "Sports" },
  { name: "Music Society", members: 780, about: "Open mics, gigs and jam sessions.", category: "Music" },
  { name: "NSS Unit", members: 905, about: "Community service, cleanups and awareness drives.", category: "College" },
  { name: "AI & ML Society", members: 1675, about: "Machine learning, LLMs, data science talks and project expos.", category: "Tech" },
  { name: "Photography & Film Club", members: 642, about: "Photo walks, short-film screenings and editing workshops.", category: "Cultural" },
  { name: "Entrepreneurship Cell", members: 1188, about: "Startup pitches, founder talks and innovation challenges.", category: "College" },
  { name: "Fitness & Yoga Circle", members: 934, about: "Yoga mornings, marathons and campus fitness challenges.", category: "Sports" },
  { name: "Classical Music Sabha", members: 517, about: "Carnatic concerts, dance recitals and heritage performances.", category: "Music" },
  { name: "UI/UX Design Guild", members: 728, about: "Design sprints, Figma practice and portfolio reviews.", category: "Workshop" },
];

const NAMES = ["Aarav Shetty", "Priya Nair", "Rohan D'Souza", "Sneha Rao", "Kiran Kumar", "Ananya Pai", "Vikram Hegde", "Divya Kamath", "Arjun Bhat", "Meera Fernandes", "Nikhil Suvarna", "Kavya Acharya", "Rahul Mendonca", "Shruti Kulkarni", "Aditya Rao", "Pooja Shetty", "Varun Nayak", "Ishita D'Silva", "Manoj Poojary", "Riya Thomas", "Deepak Salian", "Anjali Menezes", "Sandeep Poojary", "Kritika Shetty", "Mohammed Rizwan", "Shreya Bhat", "Vinay Kumar", "Lisha D'Cunha", "Pranav Hegde", "Tanvi Rao", "Ashwin Karkera", "Nisha Bangera", "Rohit Saldanha", "Pavithra Nayak", "Gaurav Prabhu", "Sahana Kamath", "Dhanush Shetty", "Melita Fernandes", "Suraj Amin", "Keerthi Rao"];

const load = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

/* ---- Rich demo seed (v2) + merge migration ----
   New seed events/communities/users live in code, so every browser sees them.
   The demo user's own registrations/likes/communities/created events are merged
   into localStorage exactly once per seed version: existing user-created events,
   registrations, profile and password are never overwritten or wiped, and
   anything the user removes after migrating stays removed. */
export const SEED_VERSION = 2;
const DEMO_CREATED = [
  { id: "demo-mine-1", title: "MCA Portfolio & GitHub Showcase", category: "Tech", date: "2027-01-21", time: "2:00 PM", venue: "PG Block Seminar Hall, St. Agnes College", description: "MCA students demo their portfolios, GitHub projects and live deployments, with feedback from faculty and alumni.", attendees: 74, likes: 96, rating: 4.9, image: null, organizer: "You", capacity: 100, price: 0, agenda: ["2:00 PM — Portfolio demos", "3:00 PM — GitHub project walkthroughs", "4:00 PM — Alumni feedback", "4:45 PM — Best showcase awards"] },
  { id: "demo-mine-2", title: "SQL & Dashboard Clinic", category: "Workshop", date: "2027-02-09", time: "10:00 AM", venue: "PG Computer Lab, St. Agnes College", description: "Bring your dataset: fix your SQL queries and polish your dashboards with peer reviews and live demos.", attendees: 58, likes: 63, rating: 4.8, image: null, organizer: "You", capacity: 80, price: 99, agenda: ["10:00 AM — SQL clinic: joins & window functions", "11:30 AM — Dashboard reviews", "1:30 PM — Live rebuild session", "3:00 PM — Showcase & certificates"] },
  { id: "demo-mine-3", title: "Campus Acoustic Jam Session", category: "Music", date: "2027-03-06", time: "5:00 PM", venue: "St. Agnes College Amphitheatre", description: "An informal evening jam for singers, guitarists and percussionists. Bring an instrument or just listen.", attendees: 41, likes: 38, rating: 4.7, image: null, organizer: "You", capacity: 60, price: 149, agenda: ["5:00 PM — Warm-up circle", "5:45 PM — Open jam set 1", "7:00 PM — Open jam set 2", "8:00 PM — Group finale"] },
];
const DEMO_JOINED = ["e16", "e1", "e3", "e18", "e21", "e8", "e14", "demo-mine-1", "demo-mine-2", "demo-mine-3"];
const DEMO_LIKED = ["e2", "e5", "e7", "e9", "e15", "e17", "e20", "e23", "e27", "e31"];
const DEMO_COMMUNITIES = ["DevMangaluru", "Data Science Club", "AI & ML Society", "Music Society", "Entrepreneurship Cell"];
const SEED_ACTIVITY = [
  { text: "Coastal Food Festival crossed 1,100 registrations", when: "2 hours ago" },
  { text: "New Year Eve Beach Concert is 89% housefull", when: "5 hours ago" },
  { text: "HackMangaluru 2026 crossed 340 registrations", when: "Yesterday" },
  { text: "AI & ML Society welcomed 48 new members this week", when: "Yesterday" },
  { text: "Career Fair & Internship Expo added 5 new companies", when: "2 days ago" },
  { text: "Marathon Mangaluru early-bird registrations opened", when: "2 days ago" },
  { text: "Christmas Carol & Choir Night rated 4.9 by attendees", when: "3 days ago" },
  { text: "Photography & Film Club published its January photo walk", when: "4 days ago" },
  { text: "Battle of Bands shortlisted 10 college bands", when: "5 days ago" },
  { text: "Winter Code Camp certificates were issued to 141 students", when: "1 week ago" },
];
export const migrateSeedData = () => {
  try {
    const version = Number(load("evofy-seed-version", 0)) || 0;
    if (version >= SEED_VERSION) return false;
    const union = (key, defaults) => {
      const current = load(key, []);
      const list = Array.isArray(current) ? current : [];
      save(key, [...new Set([...list, ...defaults])]);
    };
    union("evofy-joined", DEMO_JOINED);
    union("evofy-liked", DEMO_LIKED);
    union("evofy-communities", DEMO_COMMUNITIES);
    const created = load("evofy-created", []);
    const createdList = Array.isArray(created) ? created : [];
    const createdIds = new Set(createdList.map((e) => e && e.id));
    save("evofy-created", [...createdList, ...DEMO_CREATED.filter((e) => !createdIds.has(e.id))]);
    const activity = load("evofy-activity", []);
    const activityList = Array.isArray(activity) ? activity : [];
    const activityTexts = new Set(activityList.map((a) => a && a.text));
    save("evofy-activity", [...activityList, ...SEED_ACTIVITY.filter((a) => !activityTexts.has(a.text))].slice(0, 30));
    save("evofy-seed-version", SEED_VERSION);
    return true;
  } catch { return false; }
};
migrateSeedData();

const normalize = (e) => ({
  time: "10:00 AM", capacity: 100, price: 0,
  agenda: ["Welcome & introduction", "Main session", "Networking & closing"],
  attendees: 1, likes: 0, rating: 5.0, organizer: "You",
  ...e,
  capacity: Number(e.capacity) > 0 ? Number(e.capacity) : 100,
  price: Number(e.price) >= 0 ? Number(e.price) : 0,
  agenda: Array.isArray(e.agenda) && e.agenda.length ? e.agenda : ["Welcome & introduction", "Main session", "Networking & closing"],
});

export const getCreated = () => load("evofy-created", []).map(normalize);
export const getHiddenIds = () => load("evofy-admin-hidden", []);
export const getEvents = () => {
  const hidden = getHiddenIds();
  return [...getCreated(), ...SEED.map(normalize)].filter((e) => !hidden.includes(e.id));
};
export const isMine = (id) => getCreated().some((e) => e.id === id);
export const getCommunities = () => {
  const deleted = load("evofy-deleted-communities", []);
  return COMMUNITIES.filter((c) => !deleted.includes(c.name));
};
const isPastEvent = (e) => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return new Date(e.date + "T00:00:00") < today;
};
const defaultFeaturedIds = (events) => {
  const upcoming = events.filter((e) => !isPastEvent(e));
  const flagged = upcoming.filter((e) => e.featured)
    .sort((a, b) => a.date.localeCompare(b.date));
  const rest = upcoming.filter((e) => !e.featured)
    .sort((a, b) => b.rating - a.rating || b.attendees - a.attendees);
  return [...flagged, ...rest].slice(0, 6).map((e) => e.id);
};
export const getFeaturedIds = (events) => {
  const saved = load("evofy-featured", null);
  return Array.isArray(saved) ? saved : defaultFeaturedIds(events);
};
export const logActivity = (text) => {
  const list = load("evofy-activity", []);
  save("evofy-activity", [{ text, when: "Just now" }, ...list].slice(0, 30));
};

function useEventState() {
  const [joined, setJoined] = useState(() => load("evofy-joined", []));
  const [liked, setLiked] = useState(() => load("evofy-liked", []));
  const toggleJoin = (event) => {
    const isJoined = joined.includes(event.id);
    const next = isJoined ? joined.filter((x) => x !== event.id) : [...joined, event.id];
    setJoined(next); save("evofy-joined", next);
    toast(isJoined ? `Registration cancelled for ${event.title}` : `Registered successfully for ${event.title} 🎟️`);
  };
  const toggleLike = (event) => {
    const isLiked = liked.includes(event.id);
    const next = isLiked ? liked.filter((x) => x !== event.id) : [...liked, event.id];
    setLiked(next); save("evofy-liked", next);
    toast(isLiked ? "Removed from liked events" : "Added to liked events ❤️");
  };
  return { joined, liked, toggleJoin, toggleLike };
}

const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

export const countdown = (dateStr) => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(dateStr + "T00:00:00");
  const days = Math.round((d - today) / 86400000);
  if (days < 0) return "Event completed";
  if (days === 0) return "Starts today";
  if (days === 1) return "Starts tomorrow";
  return `Starts in ${days} days`;
};

const seatsLeft = (event, isJoined) => Math.max(0, event.capacity - event.attendees - (isJoined ? 1 : 0));
const priceLabel = (event) => (event.price > 0 ? `₹${event.price}` : "Free");
const goEvent = (id) => { window.location.hash = `/event/${id}`; };

function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function addToCalendar(event) {
  const dt = event.date.replace(/-/g, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Evofy//EN", "BEGIN:VEVENT",
    `UID:${event.id}@evofy`, `DTSTART;VALUE=DATE:${dt}`, `SUMMARY:${event.title}`,
    `LOCATION:${event.venue}`, `DESCRIPTION:${event.description} (${event.time})`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  download(`${event.title.replace(/[^\w]+/g, "-")}.ics`, ics, "text/calendar");
  toast("Calendar file downloaded 📅");
}

export async function shareEvent(event) {
  const url = `${window.location.origin}${window.location.pathname}#/event/${event.id}`;
  if (navigator.share) {
    try { await navigator.share({ title: event.title, text: `Join me at ${event.title} on Evofy`, url }); return; } catch { /* fall through */ }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast("Event link copied 🔗");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = url; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("Event link copied 🔗"); }
    catch { toast(url); }
    ta.remove();
  }
}

function CapacityBar({ event, isJoined }) {
  const taken = Math.min(event.capacity, event.attendees + (isJoined ? 1 : 0));
  const pct = Math.round((taken / event.capacity) * 100);
  const left = seatsLeft(event, isJoined);
  return (
    <Box sx={{ mt: 1.5 }}>
      <LinearProgress variant="determinate" value={pct} color={left <= 10 ? "error" : "primary"} sx={{ height: 8, borderRadius: 4 }} />
      <Typography variant="caption" color="text.secondary">
        {taken}/{event.capacity} seats filled · {left === 0 ? "Housefull" : `${left} seats left`}
      </Typography>
    </Box>
  );
}

function EventCard({ event, state }) {
  const isJoined = state.joined.includes(event.id);
  const isLiked = state.liked.includes(event.id);
  const full = seatsLeft(event, isJoined) === 0 && !isJoined;
  const past = isPastEvent(event);
  return (
    <Card sx={{ height: "100%", width: "100%", m: 0, display: "flex", flexDirection: "column", borderRadius: 3,
        transition: "transform .25s ease, box-shadow .25s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
        "&:hover img": { transform: "scale(1.07)" } }}>
      <Box sx={{ position: "relative", cursor: "pointer", overflow: "hidden" }} onClick={() => goEvent(event.id)}>
        {event.image ? (
          <CardMedia component="img" height="160" image={event.image} alt={event.title} sx={{ transition: "transform .4s ease" }} />
        ) : (
          <Box sx={{ height: 160, background: "linear-gradient(135deg,#7b2ff7,#f107a3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 22, p: 2, textAlign: "center" }}>{event.category}</Box>
        )}
        <Chip label={priceLabel(event)} size="small" color={event.price > 0 ? "warning" : "success"}
          sx={{ position: "absolute", top: 10, right: 10, fontWeight: 700 }} />
        <Box sx={{ position: "absolute", top: 10, left: 10, bgcolor: "rgba(255,255,255,.94)", color: "#1a1a2e",
            borderRadius: 2, px: 1.2, py: 0.4, textAlign: "center", lineHeight: 1.1, boxShadow: 2 }}>
          <Typography sx={{ fontWeight: 800, fontSize: 17 }}>
            {new Date(event.date + "T00:00:00").getDate()}
          </Typography>
          <Typography sx={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>
            {new Date(event.date + "T00:00:00").toLocaleDateString("en-IN", { month: "short" })}
          </Typography>
        </Box>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
          <Chip label={event.category} size="small" color="primary" />
          {getFeaturedIds(getEvents()).includes(event.id) && <Chip label="⭐ Featured" size="small" color="warning" sx={{ fontWeight: 700 }} />}
          <Chip label={countdown(event.date)} size="small" variant="outlined" />
        </Box>
        <Typography variant="h6" onClick={() => goEvent(event.id)}
          sx={{ fontWeight: 700, lineHeight: 1.25, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>
          {event.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          📅 {fmtDate(event.date)} · {event.time} · 📍 {event.venue}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>{event.description}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          👥 {event.attendees + (isJoined ? 1 : 0)} attending · ⭐ {event.rating} · by {event.organizer}
        </Typography>
        <CapacityBar event={event} isJoined={isJoined} />
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2, flexWrap: "wrap", rowGap: 1 }}>
        <Button variant={isJoined ? "outlined" : "contained"} disabled={full || (past && !isJoined)} onClick={() => state.toggleJoin(event)}
          sx={{ whiteSpace: "nowrap", flexShrink: 0, minHeight: 40 }}>
          {isJoined ? "Registered ✓" : past ? "Completed" : full ? "Housefull" : "Join / Register"}
        </Button>
        <Box sx={{ display: "flex", alignItems: "center", marginLeft: "auto" }}>
          <Button onClick={() => goEvent(event.id)} sx={{ minHeight: 40 }}>Details</Button>
          <Button onClick={() => state.toggleLike(event)} sx={{ minHeight: 40 }} startIcon={isLiked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}>
            {event.likes + (isLiked ? 1 : 0)}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

function EmptyState({ icon, title, text, actionLabel, href }) {
  return (
    <Card sx={{ p: 4, textAlign: "center" }}>
      <Typography sx={{ fontSize: 44 }}>{icon}</Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>{title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{text}</Typography>
      {actionLabel && <Button variant="contained" href={href}>{actionLabel}</Button>}
    </Card>
  );
}

function Feed({ title, subtitle, events, state: outerState }) {
  const ownState = useEventState();
  const state = outerState || ownState;
  return (
    <Box>
      {title && <Typography variant="h4" sx={{ fontWeight: 800 }}>{title}</Typography>}
      {subtitle && <Typography color="text.secondary" sx={{ mb: 3 }}>{subtitle}</Typography>}
      {events.length === 0 ? (
        <EmptyState icon="🎫" title="No events found" text="Try another search, or create the first event here."
          actionLabel="Create an Event" href="#/create-feed" />
      ) : (
        <Grid container spacing={3}>
          {events.map((e) => (
            <Grid item xs={12} sm={6} lg={4} key={e.id}><EventCard event={e} state={state} /></Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

function HeroCarousel({ events, state }) {
  const featured = useMemo(() => {
    const ids = getFeaturedIds(events);
    const list = ids.map((id) => events.find((e) => e.id === id)).filter(Boolean);
    return list.length ? list : [...events].sort((a, b) => b.rating - a.rating || b.attendees - a.attendees).slice(0, 4);
  }, [events]);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % featured.length), 4500);
    return () => clearInterval(t);
  }, [featured.length]);
  if (!featured.length) return null;
  const event = featured[idx % featured.length];
  const isJoined = state.joined.includes(event.id);
  return (
    <Card sx={{ mb: 4, overflow: "hidden", position: "relative", p: 0, m: 0 }}>
      <Box sx={{
        minHeight: 300, display: "flex", alignItems: "flex-end", color: "#fff",
        backgroundImage: event.image
          ? `linear-gradient(180deg, rgba(10,10,30,.15), rgba(10,10,30,.88)), url(${event.image})`
          : "linear-gradient(135deg,#7b2ff7,#f107a3)",
        backgroundSize: "cover", backgroundPosition: "center", p: { xs: 3, md: 5 }, pb: { xs: 10, sm: 8, md: 5 },
      }}>
        <Box sx={{ maxWidth: 720 }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
            <Chip label="⭐ Featured Event" color="warning" sx={{ fontWeight: 700 }} />
            <Chip label={countdown(event.date)} sx={{ bgcolor: "rgba(255,255,255,.9)", fontWeight: 700 }} />
            <Chip label={priceLabel(event)} color={event.price > 0 ? "warning" : "success"} sx={{ fontWeight: 700 }} />
          </Box>
          <Typography variant="h4" onClick={() => goEvent(event.id)}
            sx={{ fontWeight: 800, cursor: "pointer", textShadow: "0 2px 12px rgba(0,0,0,.5)" }}>{event.title}</Typography>
          <Typography sx={{ mt: 1, opacity: 0.95 }}>📅 {fmtDate(event.date)} · {event.time} · 📍 {event.venue}</Typography>
          <Typography sx={{ mt: 1, opacity: 0.92 }}>{event.description}</Typography>
          <Box sx={{ display: "flex", gap: 1.5, mt: 2.5, flexWrap: "wrap" }}>
            <Button variant="contained" size="large" onClick={() => state.toggleJoin(event)}>
              {isJoined ? "Registered ✓" : "Register Now"}
            </Button>
            <Button variant="outlined" size="large" onClick={() => goEvent(event.id)}
              sx={{ color: "#fff", borderColor: "#fff" }}>View Details</Button>
          </Box>
        </Box>
      </Box>
      <Box sx={{ position: "absolute", right: 16, bottom: 16, display: "flex", alignItems: "center", gap: 1 }}>
        <Button size="small" variant="contained" color="inherit" aria-label="Previous featured event"
          onClick={() => setIdx((idx - 1 + featured.length) % featured.length)}>‹ Prev</Button>
        {featured.map((f, i) => (
          <Box key={f.id} onClick={() => setIdx(i)} aria-label={`Featured ${i + 1}`}
            sx={{ width: i === idx ? 24 : 12, height: 12, borderRadius: 6, cursor: "pointer", flexShrink: 0,
              bgcolor: i === idx ? "#fff" : "rgba(255,255,255,.45)", transition: "all .3s" }} />
        ))}
        <Button size="small" variant="contained" color="inherit" aria-label="Next featured event"
          onClick={() => setIdx((idx + 1) % featured.length)}>Next ›</Button>
      </Box>
    </Card>
  );
}

function SectionHeading({ title, subtitle, viewAllHref }) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: { xs: 1, sm: 2 }, mt: 5, mb: 2.5 }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>{title}</Typography>
        {subtitle && <Typography color="text.secondary" variant="body2">{subtitle}</Typography>}
      </Box>
      {viewAllHref && <Button href={viewAllHref} sx={{ fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0, minHeight: 40 }}>View all →</Button>}
    </Box>
  );
}

export function HomePage() {
  const state = useEventState();
  const [query, setQuery] = useState("");
  const events = [...getEvents()].sort((a, b) => a.date.localeCompare(b.date));
  const future = events.filter((e) => !isPastEvent(e));
  const trendingPool = future.length ? future : events;
  const trending = [...trendingPool].sort((a, b) => (b.attendees + b.likes) - (a.attendees + a.likes)).slice(0, 6);
  const upcoming = (future.length ? future : events).slice(0, 6);
  const totalAttendees = events.reduce((sum, e) => sum + e.attendees, 0);
  const avgRating = events.length ? (events.reduce((sum, e) => sum + Number(e.rating || 0), 0) / events.length).toFixed(1) : "—";
  const stats = [
    { value: events.length, label: "Live events" },
    { value: `${totalAttendees.toLocaleString("en-IN")}+`, label: "Attendees" },
    { value: getCommunities().length, label: "Communities" },
    { value: `⭐ ${avgRating}`, label: "Avg. rating" },
  ];
  const submitSearch = () => {
    window.location.hash = query.trim() ? `/explore?q=${encodeURIComponent(query.trim())}` : "/explore";
  };
  return (
    <Box sx={{ maxWidth: "100%", overflowX: "hidden" }}>
      {/* Gradient hero */}
      <Box sx={{
        borderRadius: 4, color: "#fff", mb: 4, overflow: "hidden", position: "relative",
        background: "linear-gradient(120deg,#1b2a6b 0%,#5b2ee5 45%,#e91e8c 100%)",
        p: { xs: 3, md: 5 },
      }}>
        <Chip label="🎉 Mangaluru's event platform" sx={{ bgcolor: "rgba(255,255,255,.18)", color: "#fff", fontWeight: 700, mb: 2 }} />
        <Typography variant="h3" sx={{ fontWeight: 900, lineHeight: 1.1, fontSize: { xs: 30, md: 44 }, maxWidth: 640 }}>
          Discover events you'll love, near you.
        </Typography>
        <Typography sx={{ mt: 1.5, opacity: 0.92, maxWidth: 560 }}>
          Hackathons, fests, workshops, sports and gigs — register in one tap and get your QR ticket pass instantly.
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5, mt: 3, flexWrap: "wrap", maxWidth: 640 }}>
          <TextField
            value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") submitSearch(); }}
            placeholder="Search events or venues…"
            InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }}
            sx={{ flex: 1, minWidth: 220, bgcolor: "#fff", borderRadius: 2,
              "& .MuiOutlinedInput-root": { borderRadius: 2, color: "#1a1a2e" } }}
          />
          <Button variant="contained" size="large" onClick={submitSearch}
            sx={{ bgcolor: "#ffb300", color: "#1a1a2e", fontWeight: 800, px: 3.5,
              "&:hover": { bgcolor: "#ffa000" } }}>
            Search
          </Button>
        </Box>
        <Box sx={{ display: "flex", gap: 1, mt: 2.5, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <Chip key={c} label={c} clickable
              onClick={() => { window.location.hash = `/explore?cat=${encodeURIComponent(c)}`; }}
              sx={{ bgcolor: "rgba(255,255,255,.16)", color: "#fff", fontWeight: 700, height: 38, px: 0.5,
                "&:hover": { bgcolor: "rgba(255,255,255,.32)" } }} />
          ))}
        </Box>
        <Grid container spacing={2} sx={{ mt: 3.5, maxWidth: 760 }}>
          {stats.map((st) => (
            <Grid item xs={6} sm={3} key={st.label}>
              <Box sx={{ bgcolor: "rgba(255,255,255,.14)", borderRadius: 3, p: 2, textAlign: "center",
                  backdropFilter: "blur(4px)" }}>
                <Typography variant="h5" sx={{ fontWeight: 900 }}>{st.value}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>{st.label}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <SectionHeading title="⭐ Featured Events" subtitle="Hand-picked highlights happening soon" viewAllHref="#/best-of-reddit" />
      <HeroCarousel events={events} state={state} />

      <SectionHeading title="🔥 Trending Now" subtitle="Most attended and most liked by the community" viewAllHref="#/popular" />
      <Box sx={{ display: "flex", gap: 3, overflowX: "auto", pb: 2, scrollSnapType: "x mandatory",
          "&::-webkit-scrollbar": { height: 8 } }}>
        {trending.map((e) => (
          <Box key={e.id} sx={{ width: { xs: 272, sm: 330 }, flex: "0 0 auto", scrollSnapAlign: "start" }}>
            <EventCard event={e} state={state} />
          </Box>
        ))}
      </Box>

      <SectionHeading title="📅 Upcoming Events" subtitle="Coming up next around Mangaluru — join one, or create your own" viewAllHref="#/all" />
      <Feed title="" subtitle="" events={upcoming} state={state} />

      <Box sx={{ mt: 6, borderRadius: 4, p: { xs: 3, md: 4 }, textAlign: "center", color: "#fff",
          background: "linear-gradient(120deg,#e91e8c,#5b2ee5)" }}>
        <Typography variant="h5" sx={{ fontWeight: 900 }}>Organising something?</Typography>
        <Typography sx={{ mt: 1, opacity: 0.94 }}>
          Publish your event on Evofy in under a minute and track registrations with organiser analytics.
        </Typography>
        <Button variant="contained" size="large" href="#/create-feed"
          sx={{ mt: 2.5, bgcolor: "#fff", color: "#5b2ee5", fontWeight: 800, "&:hover": { bgcolor: "#f1eaff" } }}>
          Create an Event
        </Button>
      </Box>
    </Box>
  );
}

export const PopularPage = () => (
  <Feed title="Popular Events" subtitle="Most attended and most liked events first."
    events={[...getEvents()].sort((a, b) => (b.attendees + b.likes) - (a.attendees + a.likes))} />
);

export const AllPage = () => (
  <Feed title="All Events" subtitle="Every event on Evofy." events={getEvents()} />
);

export const BestOfPage = () => (
  <Feed title="Best of Events" subtitle="Top-rated events, loved by attendees."
    events={[...getEvents()].sort((a, b) => b.rating - a.rating || b.likes - a.likes)} />
);

export function ExplorePage({ initialQ = "", initialCat = "All" }) {
  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState(CATEGORIES.includes(initialCat) ? initialCat : "All");
  const [when, setWhen] = useState("Any time");
  const [price, setPrice] = useState("All prices");
  const [sort, setSort] = useState("Date");
  const events = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const inDays = (e, n) => {
      const d = new Date(e.date + "T00:00:00");
      return d >= today && d <= new Date(today.getTime() + n * 86400000);
    };
    const list = getEvents().filter((e) =>
      (cat === "All" || e.category === cat) &&
      (when === "Any time" || (when === "Today" && inDays(e, 0)) ||
        (when === "This week" && inDays(e, 7)) || (when === "This month" && inDays(e, 31)) ||
        (when === "Past events" && isPastEvent(e))) &&
      (price === "All prices" || (price === "Free" && e.price === 0) || (price === "Paid" && e.price > 0)) &&
      (e.title + e.venue + e.description + e.organizer).toLowerCase().includes(q.toLowerCase())
    );
    if (sort === "Popularity") list.sort((a, b) => (b.attendees + b.likes) - (a.attendees + a.likes));
    else if (sort === "Rating") list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => (isPastEvent(a) - isPastEvent(b)) ||
      (isPastEvent(a) ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
    return list;
  }, [q, cat, when, price, sort]);
  const sel = { flex: { xs: "1 1 40%", sm: "0 0 auto" }, minWidth: { xs: 0, sm: 150 } };
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Explore Events</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>Search and filter by category, date and price.</Typography>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
        <TextField label="Search events" value={q} onChange={(e) => setQ(e.target.value)} sx={{ flex: { xs: "1 1 100%", sm: "0 0 auto" }, minWidth: { xs: 0, sm: 240 } }} />
        <TextField select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} sx={sel}>
          {["All", ...CATEGORIES].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <TextField select label="Date" value={when} onChange={(e) => setWhen(e.target.value)} sx={sel}>
          {["Any time", "Today", "This week", "This month", "Past events"].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <TextField select label="Price" value={price} onChange={(e) => setPrice(e.target.value)} sx={sel}>
          {["All prices", "Free", "Paid"].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <TextField select label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} sx={sel}>
          {["Date", "Popularity", "Rating"].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Box>
      <Feed title="" subtitle={`${events.length} event(s) found`} events={events} />
    </Box>
  );
}

/* ---------------- Event form (create / edit) ---------------- */

function EventForm({ initial, heading, subheading, submitLabel, onSubmit }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = () => {
    const errs = {};
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (!form.title.trim()) errs.title = "Event title is required";
    if (!form.date) errs.date = "Date is required";
    else if (new Date(form.date + "T00:00:00") < today) errs.date = "Date must be today or in the future";
    if (!form.venue.trim()) errs.venue = "Venue is required";
    if (form.capacity === "" || !Number.isInteger(Number(form.capacity)) || Number(form.capacity) < 1)
      errs.capacity = "Capacity must be a whole number of at least 1";
    if (form.price === "" || Number.isNaN(Number(form.price)) || Number(form.price) < 0)
      errs.price = "Price must be 0 (free) or more";
    setErrors(errs);
    if (Object.keys(errs).length) { toast("Please fix the highlighted fields"); return; }
    onSubmit({
      title: form.title.trim(), category: form.category, date: form.date,
      time: form.time.trim() || "10:00 AM", venue: form.venue.trim(),
      description: form.description.trim() || "No description provided.",
      image: form.image.trim() || null, organizer: form.organizer.trim() || "You",
      capacity: Number(form.capacity), price: Number(form.price),
      agenda: form.agenda.split("\n").map((s) => s.trim()).filter(Boolean),
    });
  };
  const field = (label, key, extra = {}) => (
    <TextField fullWidth label={label} value={form[key]} onChange={set(key)}
      error={!!errors[key]} helperText={errors[key] || ""} {...extra} />
  );
  return (
    <Box sx={{ maxWidth: 680 }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>{heading}</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>{subheading}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>{field("Event title *", "title")}</Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth select label="Category" value={form.category} onChange={set("category")}>
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>{field("Date *", "date", { type: "date", InputLabelProps: { shrink: true } })}</Grid>
        <Grid item xs={12} sm={6}>{field("Time (e.g. 10:00 AM)", "time")}</Grid>
        <Grid item xs={12} sm={6}>{field("Venue *", "venue")}</Grid>
        <Grid item xs={12}>{field("Description", "description", { multiline: true, rows: 3 })}</Grid>
        <Grid item xs={12}>{field("Agenda (one item per line)", "agenda", { multiline: true, rows: 3 })}</Grid>
        <Grid item xs={12} sm={6}>{field("Organizer / community", "organizer")}</Grid>
        <Grid item xs={12} sm={6}>{field("Image URL (optional)", "image")}</Grid>
        {form.image.trim() && (
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary">Image preview</Typography>
            <Box component="img" src={form.image.trim()} alt="Event preview"
              sx={{ display: "block", width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 2, mt: 0.5 }} />
          </Grid>
        )}
        <Grid item xs={12} sm={6}>{field("Capacity (seats) *", "capacity", { type: "number", inputProps: { min: 1 } })}</Grid>
        <Grid item xs={12} sm={6}>{field("Price in ₹ (0 = Free) *", "price", { type: "number", inputProps: { min: 0 } })}</Grid>
      </Grid>
      <Button variant="contained" size="large" sx={{ mt: 3 }} onClick={submit}>{submitLabel}</Button>
    </Box>
  );
}

export function CreateEventPage() {
  return (
    <EventForm
      heading="Create a New Event"
      subheading="Fill in the details — your event appears instantly in Home, All and Explore."
      submitLabel="Publish Event"
      initial={{ title: "", category: "Tech", date: "", time: "10:00 AM", venue: "", description: "", image: "", organizer: "", capacity: 100, price: 0, agenda: "" }}
      onSubmit={(data) => {
        const event = { id: "u" + Date.now(), ...data, attendees: 1, likes: 0, rating: 5.0 };
        save("evofy-created", [event, ...load("evofy-created", [])]);
        save("evofy-joined", [...new Set([...load("evofy-joined", []), event.id])]);
        toast(`Event published: ${event.title} 🎉`);
        window.location.hash = `/event/${event.id}`;
      }}
    />
  );
}

export function EditEventPage({ id }) {
  const existing = getCreated().find((e) => e.id === id);
  if (!existing) {
    return <EmptyState icon="🔍" title="Event not found" text="You can only edit events you created on this device."
      actionLabel="Go to My Events" href="#/my-events" />;
  }
  return (
    <EventForm
      heading="Edit Event"
      subheading="Update the details — registrations and likes are preserved."
      submitLabel="Save Changes"
      initial={{ ...existing, image: existing.image || "", agenda: (existing.agenda || []).join("\n") }}
      onSubmit={(data) => {
        const updated = { ...existing, ...data };
        save("evofy-created", load("evofy-created", []).map((e) => (e.id === id ? updated : e)));
        toast(`Event updated: ${updated.title} ✅`);
        window.location.hash = `/event/${id}`;
      }}
    />
  );
}

export function deleteMyEvent(event, after) {
  if (!window.confirm(`Delete "${event.title}"? This cannot be undone.`)) return false;
  save("evofy-created", load("evofy-created", []).filter((e) => e.id !== event.id));
  save("evofy-joined", load("evofy-joined", []).filter((x) => x !== event.id));
  save("evofy-liked", load("evofy-liked", []).filter((x) => x !== event.id));
  toast(`Event deleted: ${event.title}`);
  if (after) after();
  return true;
}

export function duplicateMyEvent(event, after) {
  const copy = { ...event, id: "u" + Date.now(), title: `${event.title} (Copy)`, attendees: 1, likes: 0 };
  save("evofy-created", [copy, ...load("evofy-created", [])]);
  save("evofy-joined", [...new Set([...load("evofy-joined", []), copy.id])]);
  toast(`Event duplicated: ${copy.title}`);
  if (after) after(copy);
  return copy;
}

/* ---------------- Detail + ticket + comments ---------------- */

const COMMENT_POOL = [
  "Really looking forward to this! Registered with my friends.",
  "The agenda looks packed. Which session should beginners not miss?",
  "Attended last year — the organisation and volunteers were excellent.",
  "Is there a student discount or group registration option?",
  "Booked my ticket. Anyone travelling from Kadri or Bejai?",
  "The venue is easy to reach by bus. See everyone there!",
  "Will certificates be provided for participants?",
  "This is exactly the kind of event Mangaluru needed. Great initiative!",
  "Registered yesterday — the QR ticket came instantly. Smooth experience.",
  "Hoping for a recording or slides after the event for those who miss it.",
  "Our whole class is coming. Counting down the days!",
  "Loved the previous edition. The speakers were very approachable.",
];
const PAST_COMMENT_POOL = [
  "What a day! The event was organised so well from start to finish.",
  "Loved every session. Already waiting for the next edition.",
  "The volunteers and check-in were super smooth. Great job, team!",
  "Photos from the day are up on our community page — tag yourselves!",
  "Best event I attended this semester, hands down.",
  "Thank you to the organisers for a memorable experience.",
];
const seedComments = (event) => {
  const hash = String(event.id).split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const pool = isPastEvent(event) ? PAST_COMMENT_POOL : COMMENT_POOL;
  const count = 5 + (hash % 3); // 5–7 comments per event
  const whens = ["3 days ago", "2 days ago", "1 day ago", "12 hours ago", "5 hours ago", "2 hours ago", "1 hour ago"];
  const comments = [];
  for (let i = 0; i < count; i++) {
    comments.push({
      name: NAMES[(hash + i * 7) % NAMES.length],
      text: i === 1 && !isPastEvent(event)
        ? `Is parking available near ${event.venue.split(",")[0]}?`
        : pool[(hash + i * 5) % pool.length],
      when: whens[Math.min(i, whens.length - 1)],
    });
  }
  comments.push({
    name: event.organizer,
    text: isPastEvent(event)
      ? "Thank you everyone for making this event a success — see you at the next one!"
      : "Thanks for the interest everyone — please reach 15 minutes early for QR check-in.",
    when: "45 minutes ago",
  });
  return comments;
};

function TicketPass({ event }) {
  const attendee = (getSession() || DEMO_USER).name;
  const ticketId = `EVOFY-${event.id.toUpperCase()}-DEMO`;
  const payload = JSON.stringify({ ticket: ticketId, event: event.title, date: event.date, time: event.time, venue: event.venue, attendee });
  return (
    <Card sx={{ mt: 3, p: 3, border: "2px dashed", borderColor: "primary.main" }}>
      <Typography variant="h6" sx={{ fontWeight: 800 }}>🎟️ Your Ticket Pass</Typography>
      <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", alignItems: "center", mt: 2 }}>
        <Box sx={{ bgcolor: "#fff", p: 1.5, borderRadius: 2, lineHeight: 0 }}>
          <QRCodeSVG value={payload} size={150} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 700 }}>{event.title}</Typography>
          <Typography variant="body2" color="text.secondary">📅 {fmtDate(event.date)} · {event.time}</Typography>
          <Typography variant="body2" color="text.secondary">📍 {event.venue}</Typography>
          <Typography variant="body2" color="text.secondary">Attendee: {attendee}</Typography>
          <Typography variant="body2" sx={{ fontFamily: "monospace", mt: 1 }}>{ticketId}</Typography>
          <Typography variant="caption" color="text.secondary">Show this QR code at the entrance for check-in.</Typography>
        </Box>
      </Box>
    </Card>
  );
}

export function EventDetailPage({ id }) {
  const state = useEventState();
  const [, setTick] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [userComments, setUserComments] = useState(() => load("evofy-comments", {})[id] || []);
  const event = getEvents().find((e) => e.id === id);
  if (!event) {
    return <EmptyState icon="🔍" title="Event not found" text="This event may have been deleted."
      actionLabel="Browse Events" href="#/explore" />;
  }
  const isJoined = state.joined.includes(event.id);
  const isLiked = state.liked.includes(event.id);
  const mine = isMine(event.id);
  const comments = [...seedComments(event), ...userComments];
  const addComment = () => {
    if (!commentText.trim()) { toast("Write a comment first"); return; }
    const all = load("evofy-comments", {});
    const next = [...(all[id] || []), { name: "You", text: commentText.trim(), when: "Just now" }];
    all[id] = next; save("evofy-comments", all);
    setUserComments(next); setCommentText("");
    toast("Comment posted 💬");
  };
  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      <Button href="#/home" sx={{ mb: 2 }}>← Back to events</Button>
      <Card sx={{ overflow: "hidden", p: 0, m: 0 }}>
        {event.image ? (
          <CardMedia component="img" height="320" image={event.image} alt={event.title} />
        ) : (
          <Box sx={{ height: 240, background: "linear-gradient(135deg,#7b2ff7,#f107a3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 30 }}>{event.category}</Box>
        )}
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
            <Chip label={event.category} color="primary" />
            <Chip label={countdown(event.date)} variant="outlined" />
            <Chip label={priceLabel(event)} color={event.price > 0 ? "warning" : "success"} sx={{ fontWeight: 700 }} />
            {mine && <Chip label="Created by you" color="secondary" />}
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>{event.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            📅 {fmtDate(event.date)} · {event.time} &nbsp;·&nbsp; 📍 {event.venue}
          </Typography>
          <Typography color="text.secondary">
            👥 {event.attendees + (isJoined ? 1 : 0)} attending · ⭐ {event.rating} · Organised by {event.organizer}
          </Typography>
          <CapacityBar event={event} isJoined={isJoined} />
          <Typography sx={{ mt: 2.5 }}>{event.description}</Typography>

          <Typography variant="h6" sx={{ fontWeight: 800, mt: 3.5, mb: 1 }}>Agenda</Typography>
          {(event.agenda || []).map((a, i) => (
            <Typography key={i} sx={{ mb: 0.75 }}>•&nbsp; {a}</Typography>
          ))}

          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 3.5 }}>
            <Button variant={isJoined ? "outlined" : "contained"} size="large"
              disabled={(seatsLeft(event, isJoined) === 0 || isPastEvent(event)) && !isJoined}
              onClick={() => state.toggleJoin(event)}>
              {isJoined ? "Registered ✓ (tap to cancel)" : isPastEvent(event) ? "Event Completed" : "Register for this Event"}
            </Button>
            <Button variant="outlined" size="large" onClick={() => state.toggleLike(event)}
              startIcon={isLiked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}>
              {event.likes + (isLiked ? 1 : 0)}
            </Button>
            <Button variant="outlined" size="large" onClick={() => shareEvent(event)}>Share</Button>
            <Button variant="outlined" size="large" onClick={() => addToCalendar(event)}>Add to Calendar</Button>
          </Box>

          {mine && (
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 2 }}>
              <Button variant="outlined" href={`#/edit/${event.id}`}>Edit Event</Button>
              <Button variant="outlined" onClick={() => duplicateMyEvent(event, () => setTick((t) => t + 1))}>Duplicate</Button>
              <Button variant="outlined" color="error"
                onClick={() => deleteMyEvent(event, () => { window.location.hash = "/my-events"; })}>Delete Event</Button>
            </Box>
          )}

          {isJoined && <TicketPass event={event} />}

          <Divider sx={{ my: 4 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Discussion ({comments.length})</Typography>
          {comments.map((c, i) => (
            <Box key={i} sx={{ display: "flex", gap: 1.5, mb: 2 }}>
              <Avatar sx={{ width: 36, height: 36, fontSize: 14 }}>{c.name.charAt(0)}</Avatar>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{c.name}
                  <Typography component="span" variant="caption" color="text.secondary"> · {c.when}</Typography>
                </Typography>
                <Typography variant="body2">{c.text}</Typography>
              </Box>
            </Box>
          ))}
          <Box sx={{ display: "flex", gap: 1.5, mt: 2, flexWrap: "wrap" }}>
            <TextField label="Add a comment" value={commentText} onChange={(e) => setCommentText(e.target.value)}
              sx={{ flex: 1, minWidth: 240 }} onKeyDown={(e) => { if (e.key === "Enter") addComment(); }} />
            <Button variant="contained" onClick={addComment}>Post Comment</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

/* ---------------- My Events ---------------- */

export function MyEventsPage() {
  const state = useEventState();
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);
  const all = getEvents();
  const registered = all.filter((e) => state.joined.includes(e.id));
  const created = getCreated();
  const liked = all.filter((e) => state.liked.includes(e.id));
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>My Events</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {registered.length} registered · {created.length} created by you · {liked.length} liked
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>🎟️ Registered Events</Typography>
      {registered.length === 0 ? (
        <EmptyState icon="🎟️" title="No registrations yet" text="Register for an event and your QR ticket pass will appear on its page."
          actionLabel="Explore Events" href="#/explore" />
      ) : <Feed title="" subtitle="" events={registered} state={state} />}

      <Typography variant="h6" sx={{ fontWeight: 800, mt: 5, mb: 2 }}>🛠️ Created by Me</Typography>
      {created.length === 0 ? (
        <EmptyState icon="✨" title="You haven't created an event yet" text="Publish your first event — it appears instantly across Evofy."
          actionLabel="Create an Event" href="#/create-feed" />
      ) : (
        <Grid container spacing={3}>
          {created.map((e) => (
            <Grid item xs={12} sm={6} lg={4} key={e.id}>
              <EventCard event={e} state={state} />
              <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
                <Button size="small" variant="outlined" href={`#/edit/${e.id}`}>Edit</Button>
                <Button size="small" variant="outlined" onClick={() => duplicateMyEvent(e, refresh)}>Duplicate</Button>
                <Button size="small" variant="outlined" color="error" onClick={() => deleteMyEvent(e, refresh)}>Delete</Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      {liked.length > 0 && (
        <>
          <Typography variant="h6" sx={{ fontWeight: 800, mt: 5, mb: 2 }}>❤️ Liked Events</Typography>
          <Feed title="" subtitle="" events={liked} state={state} />
        </>
      )}
    </Box>
  );
}

/* ---------------- Calendar ---------------- */

export function CalendarPage() {
  const events = getEvents();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    if (events.some((e) => e.date.startsWith(thisMonth))) return new Date(now.getFullYear(), now.getMonth(), 1);
    const next = events.filter((e) => !isPastEvent(e)).sort((a, b) => a.date.localeCompare(b.date))[0]
      || [...events].sort((a, b) => a.date.localeCompare(b.date))[0];
    const d = next ? new Date(next.date + "T00:00:00") : now;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const year = cursor.getFullYear(), month = cursor.getMonth();
  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);
  const byDate = {};
  events.forEach((e) => { (byDate[e.date] = byDate[e.date] || []).push(e); });
  const cells = [...Array(startDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const monthName = cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Event Calendar</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Click an event to open its details and register.</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.75, sm: 2 }, mb: 2, flexWrap: "wrap" }}>
        <Button variant="outlined" onClick={() => setCursor(new Date(year, month - 1, 1))}
          sx={{ whiteSpace: "nowrap", minHeight: 40, px: { xs: 1.25, sm: 2 } }}>‹ Prev</Button>
        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: { xs: 16, sm: 20 }, whiteSpace: "nowrap" }}>{monthName}</Typography>
        <Button variant="outlined" onClick={() => setCursor(new Date(year, month + 1, 1))}
          sx={{ whiteSpace: "nowrap", minHeight: 40, px: { xs: 1.25, sm: 2 } }}>Next ›</Button>
        <Button onClick={() => { const n = new Date(); setCursor(new Date(n.getFullYear(), n.getMonth(), 1)); }}
          sx={{ minHeight: 40 }}>Today</Button>
      </Box>
      <Grid container spacing={1}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <Grid item xs={12 / 7} key={d}><Typography align="center" sx={{ fontWeight: 700, fontSize: { xs: 12, sm: 16 } }}>{d}</Typography></Grid>
        ))}
        {cells.map((day, i) => {
          const dateStr = day ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : null;
          const dayEvents = dateStr ? (byDate[dateStr] || []) : [];
          return (
            <Grid item xs={12 / 7} key={i}>
              <Card sx={{
                minHeight: { xs: 92, sm: 104 }, p: { xs: 0.5, sm: 1 }, m: 0,
                outline: dateStr === todayStr ? "2px solid" : "none", outlineColor: "primary.main",
                opacity: day ? 1 : 0.35,
              }}>
                <Typography variant="body2" sx={{ fontWeight: dateStr === todayStr ? 800 : 600 }}>
                  {day || ""}{dateStr === todayStr ? " · Today" : ""}
                </Typography>
                {dayEvents.map((e) => (
                  <Chip key={e.id} label={e.title} size="small" color="primary" onClick={() => goEvent(e.id)}
                    sx={{ mt: 0.75, width: "100%", height: "auto", minHeight: { xs: 36, sm: 24 }, cursor: "pointer", borderRadius: 1.5,
                      "& .MuiChip-label": { whiteSpace: "normal", overflow: "visible", lineHeight: 1.15,
                        fontSize: { xs: 9.5, sm: 12 }, px: { xs: 0.25, sm: 1 }, py: 0.5, textAlign: "center", overflowWrap: "anywhere" } }} />
                ))}
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

/* ---------------- Organiser analytics ---------------- */

const simulatedAttendees = (events, joined) => {
  const rows = [];
  events.forEach((e) => {
    const seed = e.id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
    const count = Math.min(10, Math.max(4, Math.round(e.attendees / 90)));
    const past = isPastEvent(e);
    const nearFull = e.capacity - e.attendees <= Math.max(10, e.capacity * 0.08);
    for (let i = 0; i < count; i++) {
      const status = past ? (i % 6 === 5 ? "No-show" : "Checked in")
        : (nearFull && i >= count - 2 ? "Waitlisted" : "Registered");
      rows.push({ name: NAMES[(seed + i * 3) % NAMES.length], event: e.title, date: e.date, ticket: `EVOFY-${e.id.toUpperCase()}-${1000 + seed + i}`, status });
    }
    if (joined.includes(e.id)) {
      rows.push({ name: `${(getSession() || DEMO_USER).name} (You)`, event: e.title, date: e.date, ticket: `EVOFY-${e.id.toUpperCase()}-YOU`, status: past ? "Checked in" : "Registered" });
    }
  });
  return rows.sort((a, b) => a.date.localeCompare(b.date));
};

function BarRow({ label, value, max, suffix }) {
  return (
    <Box sx={{ mb: 1.75 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{label}</Typography>
        <Typography variant="body2" color="text.secondary">{value.toLocaleString("en-IN")}{suffix || ""}</Typography>
      </Box>
      <LinearProgress variant="determinate" value={max ? Math.round((value / max) * 100) : 0}
        sx={{ height: 12, borderRadius: 6, mt: 0.5 }} />
    </Box>
  );
}

export function AnalyticsPage() {
  const state = useEventState();
  const events = getEvents();
  const totalReg = events.reduce((s, e) => s + e.attendees + (state.joined.includes(e.id) ? 1 : 0), 0);
  const totalLikes = events.reduce((s, e) => s + e.likes + (state.liked.includes(e.id) ? 1 : 0), 0);
  const avgRating = (events.reduce((s, e) => s + e.rating, 0) / events.length).toFixed(1);
  const revenue = events.reduce((s, e) => s + e.price * e.attendees, 0);
  const byCategory = CATEGORIES.map((c) => ({
    label: c,
    value: events.filter((e) => e.category === c).reduce((s, e) => s + e.attendees, 0),
  })).filter((x) => x.value > 0).sort((a, b) => b.value - a.value);
  const topEvents = [...events].sort((a, b) => b.attendees - a.attendees).slice(0, 5);
  const byMonth = Object.entries(events.reduce((acc, e) => {
    const key = e.date.slice(0, 7);
    acc[key] = (acc[key] || 0) + e.attendees;
    return acc;
  }, {})).sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => ({
    label: new Date(key + "-01T00:00:00").toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
    value,
  }));
  const attendees = simulatedAttendees(events, state.joined);
  const kpis = [
    { label: "Total Events", value: events.length, icon: "🎫" },
    { label: "Total Registrations", value: totalReg.toLocaleString("en-IN"), icon: "👥" },
    { label: "Total Likes", value: totalLikes.toLocaleString("en-IN"), icon: "❤️" },
    { label: "Average Rating", value: `${avgRating} ⭐`, icon: "📊" },
    { label: "Ticket Revenue (est.)", value: `₹${revenue.toLocaleString("en-IN")}`, icon: "💰" },
    { label: "Your Registrations", value: state.joined.length, icon: "🎟️" },
    { label: "Upcoming Events", value: events.filter((e) => !isPastEvent(e)).length, icon: "📅" },
    { label: "Communities", value: getCommunities().length, icon: "🌐" },
  ];
  const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const exportAttendees = () => {
    const rows = [["Name", "Event", "Date", "Ticket ID", "Status"],
      ...attendees.map((a) => [a.name, a.event, a.date, a.ticket, a.status])];
    download("evofy-attendees.csv", rows.map((r) => r.map(csvEscape).join(",")).join("\n"), "text/csv");
    toast("Attendees CSV downloaded ⬇️");
  };
  const exportEvents = () => {
    const rows = [["Event", "Category", "Date", "Venue", "Price", "Capacity", "Registrations", "Likes", "Rating"],
      ...events.map((e) => [e.title, e.category, e.date, e.venue, e.price, e.capacity, e.attendees, e.likes, e.rating])];
    download("evofy-events.csv", rows.map((r) => r.map(csvEscape).join(",")).join("\n"), "text/csv");
    toast("Events CSV downloaded ⬇️");
  };
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Organiser Analytics</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>How events on Evofy are performing — registrations, ratings and revenue.</Typography>
      <Grid container spacing={3} sx={{ mb: 1 }}>
        {kpis.map((k) => (
          <Grid item xs={6} sm={4} md={3} key={k.label}>
            <Card sx={{ textAlign: "center", height: "100%", m: 0 }}>
              <CardContent>
                <Typography sx={{ fontSize: 28 }}>{k.icon}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{k.value}</Typography>
                <Typography variant="body2" color="text.secondary">{k.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Registrations by Category</Typography>
              {byCategory.map((x) => <BarRow key={x.label} label={x.label} value={x.value} max={byCategory[0].value} />)}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Top Events by Registrations</Typography>
              {topEvents.map((e) => <BarRow key={e.id} label={e.title} value={e.attendees} max={topEvents[0].attendees} />)}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Registrations by Month</Typography>
              {byMonth.map((x) => <BarRow key={x.label} label={x.label} value={x.value} max={Math.max(...byMonth.map((m) => m.value))} />)}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 4, mb: 2 }}>
        <Button variant="contained" onClick={exportAttendees}>Download Attendees CSV</Button>
        <Button variant="outlined" onClick={exportEvents}>Download Events CSV</Button>
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>Attendees ({attendees.length} sample registrations)</Typography>
      <Card sx={{ overflow: "auto", maxHeight: 540, p: 0, m: 0 }}>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Event</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Ticket ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendees.map((a, i) => (
              <TableRow key={i}>
                <TableCell>{a.name}</TableCell><TableCell>{a.event}</TableCell>
                <TableCell>{fmtDate(a.date)}</TableCell><TableCell>{a.ticket}</TableCell>
                <TableCell><Chip label={a.status} size="small" color={a.status === "Waitlisted" ? "warning" : a.status === "No-show" ? "default" : "success"} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
        Sample attendee names are simulated for the demo; your own registrations are marked “(You)”.
      </Typography>
    </Box>
  );
}

/* ---------------- Communities & info pages ---------------- */

export function CommunitiesPage() {
  const [joinedComm, setJoinedComm] = useState(() => load("evofy-communities", []));
  const toggle = (name) => {
    const isJoined = joinedComm.includes(name);
    const next = isJoined ? joinedComm.filter((x) => x !== name) : [...joinedComm, name];
    setJoinedComm(next); save("evofy-communities", next);
    toast(isJoined ? `Left ${name}` : `Joined ${name} 🎉`);
  };
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Communities</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Join a community to discover its events first.</Typography>
      <Grid container spacing={3}>
        {getCommunities().map((c) => (
          <Grid item xs={12} sm={6} lg={4} key={c.name}>
            <Card sx={{ height: "100%", m: 0 }}>
              <CardContent>
                <Chip label={c.category} size="small" color="secondary" sx={{ mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{c.about}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  👥 {(c.members + (joinedComm.includes(c.name) ? 1 : 0)).toLocaleString("en-IN")} members
                  {" · "}📅 {getEvents().filter((e) => e.organizer === c.name && !isPastEvent(e)).length} upcoming events
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button variant={joinedComm.includes(c.name) ? "outlined" : "contained"} onClick={() => toggle(c.name)}>
                  {joinedComm.includes(c.name) ? "Joined ✓" : "Join Community"}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function InfoPage({ title, lines }) {
  return (
    <Box sx={{ maxWidth: 760 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>{title}</Typography>
      {lines.map((l, i) => <Typography key={i} sx={{ mb: 1.5 }}>{l}</Typography>)}
    </Box>
  );
}

export const RulesPage = () => (
  <InfoPage title="Evofy Rules" lines={[
    "1. Post only genuine events with correct date, venue and organizer details.",
    "2. Be respectful — no spam, hate speech or misleading event listings.",
    "3. Register only for events you plan to attend, so organizers can plan seating and refreshments.",
    "4. Organizers must update or cancel listings if plans change.",
    "5. Evofy is a student project demo; events shown are sample listings for demonstration.",
  ]} />
);

export const PrivacyPage = () => (
  <InfoPage title="Privacy Policy" lines={[
    "Evofy is a demo event management system built by Winol Fernandes.",
    "Events you create, join or like, your comments and theme preference are stored only in your own browser (localStorage) — nothing is sent to a server.",
    "No personal data is collected, tracked or shared with third parties.",
    "Clearing your browser storage removes all locally saved Evofy data.",
  ]} />
);

export const TermsPage = () => (
  <InfoPage title="User Agreement" lines={[
    "By using Evofy you agree to use it for discovering, creating and joining events in a lawful, respectful way.",
    "Sample events are provided for demonstration; always confirm details with the organizer before travelling.",
    "You are responsible for the accuracy of events you publish.",
    "Evofy is provided as-is, without warranty, as a portfolio project.",
  ]} />
);

export const TechFeedPage = () => (
  <Feed title="Tech Events" subtitle="Hackathons, bootcamps and developer meetups."
    events={getEvents().filter((e) => e.category === "Tech" || e.category === "Workshop")} />
);

/* ---------------- Admin dashboard ---------------- */

const SIM_USERS = NAMES.map((name, i) => ({
  name,
  email: name.toLowerCase().replace(/[^a-z ]/g, "").trim().replace(/\s+/g, ".") + "@example.com",
  role: i % 4 === 0 ? "Organiser" : "User",
  joined: ["Jun 2026", "Jul 2026", "Aug 2026", "Sep 2026", "Oct 2026", "Nov 2026", "Dec 2026"][i % 7],
  registrations: 2 + ((i * 7) % 14),
  community: COMMUNITIES[i % COMMUNITIES.length].name,
  simulated: true,
}));

export function AdminPage() {
  const session = getSession();
  const state = useEventState();
  const [, setTick] = useState(0);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const refresh = () => setTick((t) => t + 1);

  if (!session || session.role !== "admin") {
    return (
      <Box sx={{ maxWidth: 560, mx: "auto", mt: 4 }}>
        <Card sx={{ p: 4, textAlign: "center" }}>
          <Typography sx={{ fontSize: 48 }}>🔒</Typography>
          <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>Admin access only</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            You are signed in as {session ? `${session.name} (${session.email})` : "a guest"}.
            The Admin dashboard needs the admin account: <b>admin@evofy.app</b> / <b>admin123</b>.
          </Typography>
          <Button variant="contained" size="large" onClick={() => {
            logoutDemo();
            toast("Log in as admin to open the dashboard 🔐");
            window.location.hash = "/login";
          }}>
            Login as Admin
          </Button>
        </Card>
      </Box>
    );
  }

  const events = getEvents();
  const featuredIds = getFeaturedIds(events);
  const communities = getCommunities();
  const disabledUsers = load("evofy-disabled-users", []);
  const users = [
    { name: getProfile(DEMO_USER.email).name, email: DEMO_USER.email, role: "User", joined: "Dec 2026" },
    { name: getProfile(ADMIN_USER.email).name, email: ADMIN_USER.email, role: "Admin", joined: "Dec 2026" },
    ...SIM_USERS,
  ];
  const totalReg = events.reduce((sum, e) => sum + e.attendees + (state.joined.includes(e.id) ? 1 : 0), 0);
  const revenue = events.reduce((sum, e) => sum + e.price * e.attendees, 0);
  const avgRating = events.length ? (events.reduce((sum, e) => sum + e.rating, 0) / events.length).toFixed(1) : "—";
  const kpis = [
    { label: "Total Events", value: events.length, icon: "🎫" },
    { label: "Registrations", value: totalReg.toLocaleString("en-IN"), icon: "👥" },
    { label: "Communities", value: communities.length, icon: "🌐" },
    { label: "Users", value: users.length, icon: "🧑‍🤝‍🧑" },
    { label: "Revenue (est.)", value: `₹${revenue.toLocaleString("en-IN")}`, icon: "💰" },
    { label: "Avg. Rating", value: `${avgRating} ⭐`, icon: "📊" },
    { label: "Total Likes", value: events.reduce((sum, e) => sum + e.likes, 0).toLocaleString("en-IN"), icon: "❤️" },
    { label: "Community Members", value: communities.reduce((sum, c) => sum + c.members, 0).toLocaleString("en-IN"), icon: "👥" },
  ];
  const byCategory = CATEGORIES.map((c) => ({
    label: c,
    events: events.filter((e) => e.category === c).length,
    value: events.filter((e) => e.category === c).reduce((sum, e) => sum + e.attendees, 0),
  })).filter((x) => x.events > 0).sort((a, b) => b.value - a.value);
  const byMonth = Object.entries(events.reduce((acc, e) => {
    const key = e.date.slice(0, 7);
    acc[key] = acc[key] || { events: 0, value: 0 };
    acc[key].events += 1;
    acc[key].value += e.attendees;
    return acc;
  }, {})).sort(([a], [b]) => a.localeCompare(b)).map(([key, v]) => ({
    label: `${new Date(key + "-01T00:00:00").toLocaleDateString("en-IN", { month: "short", year: "numeric" })} (${v.events} events)`,
    value: v.value,
  }));
  const filteredEvents = events.filter((e) =>
    (cat === "All" || e.category === cat) &&
    (e.title + e.venue + e.organizer + e.category).toLowerCase().includes(q.toLowerCase()));
  const activity = load("evofy-activity", []).slice(0, 10);
  const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const exportCsv = (name, rows, label) => {
    download(name, rows.map((r) => r.map(csvEscape).join(",")).join("\n"), "text/csv");
    toast(`${label} CSV downloaded ⬇️`);
  };

  const toggleFeatured = (event) => {
    const current = getFeaturedIds(events);
    const isFeatured = current.includes(event.id);
    const next = isFeatured ? current.filter((id) => id !== event.id) : [...current, event.id];
    save("evofy-featured", next);
    logActivity(`${isFeatured ? "Unfeatured" : "Featured"} event: ${event.title}`);
    toast(isFeatured ? `Removed from Featured: ${event.title}` : `Featured on Home: ${event.title} ⭐`);
    refresh();
  };
  const adminDeleteEvent = (event) => {
    if (!window.confirm(`Delete "${event.title}" from Evofy? You can restore it with Reset demo data.`)) return;
    if (isMine(event.id)) {
      save("evofy-created", load("evofy-created", []).filter((e) => e.id !== event.id));
    } else {
      save("evofy-admin-hidden", [...new Set([...getHiddenIds(), event.id])]);
    }
    save("evofy-featured", getFeaturedIds(events).filter((id) => id !== event.id));
    logActivity(`Deleted event: ${event.title}`);
    toast(`Event deleted: ${event.title}`);
    refresh();
  };
  const toggleUser = (user) => {
    const disabled = disabledUsers.includes(user.email);
    save("evofy-disabled-users", disabled
      ? disabledUsers.filter((e) => e !== user.email)
      : [...disabledUsers, user.email]);
    logActivity(`${disabled ? "Enabled" : "Disabled"} user: ${user.name}`);
    toast(disabled ? `User enabled: ${user.name}` : `User disabled: ${user.name}`);
    refresh();
  };
  const deleteCommunity = (community) => {
    if (!window.confirm(`Delete the "${community.name}" community? Reset demo data restores it.`)) return;
    save("evofy-deleted-communities", [...new Set([...load("evofy-deleted-communities", []), community.name])]);
    logActivity(`Deleted community: ${community.name}`);
    toast(`Community deleted: ${community.name}`);
    refresh();
  };
  const resetDemoData = () => {
    if (!window.confirm("Reset all demo data? Seeded events, communities and users will be restored, and locally created events, registrations, likes and comments will be cleared.")) return;
    ["evofy-created", "evofy-joined", "evofy-liked", "evofy-comments", "evofy-communities",
     "evofy-admin-hidden", "evofy-featured", "evofy-disabled-users", "evofy-deleted-communities",
     "evofy-activity", "evofy-seed-version"].forEach((k) => { try { localStorage.removeItem(k); } catch {} });
    migrateSeedData();
    toast("Demo data reset — everything restored ♻️");
    refresh();
  };
  const eventStatus = (e) => {
    if (countdown(e.date) === "Event completed") return { label: "Completed", color: "default" };
    if (seatsLeft(e, state.joined.includes(e.id)) === 0) return { label: "Housefull", color: "error" };
    return { label: "Live", color: "success" };
  };

  return (
    <Box sx={{ maxWidth: "100%", overflowX: "hidden" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2, flexWrap: "wrap" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>🛡️ Admin Dashboard</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Signed in as {session.name} ({session.email}) — manage events, users and communities.
          </Typography>
        </Box>
        <Button variant="outlined" color="warning" onClick={resetDemoData}>♻️ Reset demo data</Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 1 }}>
        {kpis.map((k) => (
          <Grid item xs={6} sm={4} md={3} key={k.label}>
            <Card sx={{ textAlign: "center", height: "100%", m: 0 }}>
              <CardContent>
                <Typography sx={{ fontSize: 28 }}>{k.icon}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{k.value}</Typography>
                <Typography variant="body2" color="text.secondary">{k.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Registrations by Category</Typography>
              {byCategory.map((x) => (
                <BarRow key={x.label} label={`${x.label} (${x.events} event${x.events === 1 ? "" : "s"})`}
                  value={x.value} max={byCategory[0] ? byCategory[0].value : 0} />
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Registrations by Month</Typography>
              {byMonth.map((x) => (
                <BarRow key={x.label} label={x.label} value={x.value}
                  max={Math.max(...byMonth.map((m) => m.value))} />
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", m: 0 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Recent Activity</Typography>
              {activity.map((a, i) => (
                <Box key={i} sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1.25 }}>
                  <Typography variant="body2">• {a.text}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>{a.when}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ fontWeight: 800, mt: 5, mb: 2 }}>🎫 All Events Management</Typography>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
        <TextField label="Search events" value={q} onChange={(e) => setQ(e.target.value)} sx={{ flex: { xs: "1 1 100%", sm: "0 0 auto" }, minWidth: { xs: 0, sm: 240 } }} />
        <TextField select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} sx={{ flex: { xs: "1 1 40%", sm: "0 0 auto" }, minWidth: { xs: 0, sm: 160 } }}>
          {["All", ...CATEGORIES].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
        <Button variant="contained" onClick={() => exportCsv("evofy-admin-events.csv",
          [["Event", "Category", "Date", "Venue", "Organiser", "Price", "Capacity", "Attendees", "Rating", "Featured"],
           ...events.map((e) => [e.title, e.category, e.date, e.venue, e.organizer, e.price, e.capacity, e.attendees, e.rating, featuredIds.includes(e.id) ? "Yes" : "No"])],
          "Events")}>
          Download Events CSV
        </Button>
      </Box>
      <Card sx={{ overflow: "auto", maxHeight: 560, p: 0, m: 0 }}>
        <Table size="small" stickyHeader sx={{ minWidth: 860 }}>
          <TableHead>
            <TableRow>
              {["Event", "Category", "Date", "Attendees", "Price", "Status", "Actions"].map((h) => (
                <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEvents.map((e) => {
              const st = eventStatus(e);
              const featured = featuredIds.includes(e.id);
              return (
                <TableRow key={e.id} hover>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{e.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{e.venue} · by {e.organizer}</Typography>
                  </TableCell>
                  <TableCell><Chip label={e.category} size="small" color="primary" /></TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>{fmtDate(e.date)}</TableCell>
                  <TableCell>{(e.attendees + (state.joined.includes(e.id) ? 1 : 0)).toLocaleString("en-IN")} / {e.capacity}</TableCell>
                  <TableCell>{priceLabel(e)}</TableCell>
                  <TableCell>
                    <Chip label={st.label} size="small" color={st.color} />
                    {featured && <Chip label="⭐ Featured" size="small" color="warning" sx={{ ml: 0.75, fontWeight: 700 }} />}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    <Button size="small" sx={{ minHeight: 36 }} onClick={() => goEvent(e.id)}>View</Button>
                    <Button size="small" sx={{ minHeight: 36 }} onClick={() => toggleFeatured(e)}>{featured ? "Unfeature" : "Feature"}</Button>
                    <Button size="small" sx={{ minHeight: 36 }} color="error" onClick={() => adminDeleteEvent(e)}>Delete</Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {filteredEvents.length === 0 && (
              <TableRow><TableCell colSpan={7}>No events match your search.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Typography variant="h6" sx={{ fontWeight: 800, mt: 5, mb: 2 }}>🧑‍🤝‍🧑 Users Management</Typography>
      <Box sx={{ mb: 2 }}>
        <Button variant="outlined" onClick={() => exportCsv("evofy-admin-users.csv",
          [["Name", "Email", "Role", "Joined", "Registrations", "Community", "Status"],
           ...users.map((u) => [u.name, u.email, u.role, u.joined, u.registrations || state.joined.length, u.community || "—", disabledUsers.includes(u.email) ? "Disabled" : "Active"])],
          "Users")}>
          Download Users CSV
        </Button>
      </Box>
      <Card sx={{ overflow: "auto", maxHeight: 540, p: 0, m: 0 }}>
        <Table size="small" stickyHeader sx={{ minWidth: 860 }}>
          <TableHead>
            <TableRow>
              {["User", "Email", "Role", "Joined", "Registrations", "Community", "Status", "Actions"].map((h) => (
                <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => {
              const disabled = disabledUsers.includes(u.email);
              return (
                <TableRow key={u.email} hover>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: 12, bgcolor: u.role === "Admin" ? "warning.main" : "primary.main" }}>
                        {u.name.split(" ").map((w) => w[0]).join("")}
                      </Avatar>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{u.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell><Chip label={u.role} size="small" color={u.role === "Admin" ? "warning" : "default"} /></TableCell>
                  <TableCell>{u.joined}</TableCell>
                  <TableCell>{u.registrations || state.joined.length}</TableCell>
                  <TableCell>{u.community || "—"}</TableCell>
                  <TableCell><Chip label={disabled ? "Disabled" : "Active"} size="small" color={disabled ? "error" : "success"} /></TableCell>
                  <TableCell>
                    {u.simulated ? (
                      <Button size="small" color={disabled ? "success" : "error"} onClick={() => toggleUser(u)}>
                        {disabled ? "Enable" : "Disable"}
                      </Button>
                    ) : (
                      <Typography variant="caption" color="text.secondary">Demo account</Typography>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
        Simulated users are sample data for the demo; the two demo accounts cannot be disabled.
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 800, mt: 5, mb: 2 }}>🌐 Communities Management</Typography>
      <Card sx={{ overflowX: "auto", p: 0, m: 0 }}>
        <Table size="small" sx={{ minWidth: 640 }}>
          <TableHead>
            <TableRow>
              {["Community", "Category", "Members", "Actions"].map((h) => (
                <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {communities.map((c) => (
              <TableRow key={c.name} hover>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{c.about}</Typography>
                </TableCell>
                <TableCell><Chip label={c.category} size="small" color="secondary" /></TableCell>
                <TableCell>{c.members.toLocaleString("en-IN")}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <Button size="small" href="#/communities">View</Button>
                  <Button size="small" sx={{ minHeight: 36 }} color="error" onClick={() => deleteCommunity(c)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
            {communities.length === 0 && (
              <TableRow><TableCell colSpan={4}>No communities left — use Reset demo data to restore them.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </Box>
  );
}

/* ---------------- User profile page ---------------- */

export function ProfilePage({ dark, toggleDark, initialTab = "tickets" }) {
  const session = getSession() || { ...DEMO_USER, name: getProfile(DEMO_USER.email).name };
  const profile = getProfile(session.email);
  const state = useEventState();
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);
  const [tab, setTab] = useState(initialTab);
  const [form, setForm] = useState({ name: profile.name, bio: profile.bio, location: profile.location });
  const [ticketEvent, setTicketEvent] = useState(null);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");

  const all = getEvents();
  const tickets = all.filter((e) => state.joined.includes(e.id));
  const liked = all.filter((e) => state.liked.includes(e.id));
  const created = getCreated();
  const joinedCommunities = getCommunities().filter((c) => load("evofy-communities", []).includes(c.name));
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const stats = [
    { label: "Tickets", value: tickets.length, icon: "🎟️" },
    { label: "Liked", value: liked.length, icon: "❤️" },
    { label: "Created", value: created.length, icon: "✨" },
    { label: "Communities", value: joinedCommunities.length, icon: "🌐" },
  ];
  const tabs = [
    { id: "tickets", label: `🎟️ My Tickets (${tickets.length})` },
    { id: "liked", label: `❤️ Liked Events (${liked.length})` },
    { id: "created", label: `✨ My Created Events (${created.length})` },
    { id: "communities", label: `🌐 Communities (${joinedCommunities.length})` },
    { id: "settings", label: "⚙️ Account Settings" },
  ];

  const saveProfile = () => {
    if (!form.name.trim()) { toast("Display name cannot be empty"); return; }
    updateProfile({ name: form.name.trim(), bio: form.bio.trim(), location: form.location.trim() });
    toast("Profile updated ✅");
    refresh();
  };
  const submitPassword = () => {
    if (pw.next !== pw.confirm) { setPwError("New password and confirmation do not match."); return; }
    const err = changePassword(pw.current, pw.next);
    if (err) { setPwError(err); return; }
    setPwError(""); setPw({ current: "", next: "", confirm: "" });
    toast("Password changed — use it next time you log in 🔐");
  };
  const leaveCommunity = (name) => {
    save("evofy-communities", load("evofy-communities", []).filter((x) => x !== name));
    toast(`Left ${name}`);
    refresh();
  };

  return (
    <Box sx={{ maxWidth: 980, mx: "auto", overflowX: "hidden" }}>
      <Card sx={{ overflow: "hidden", p: 0, m: 0 }}>
        <Box sx={{ height: 130, background: "linear-gradient(120deg,#1b2a6b,#5b2ee5 50%,#e91e8c)" }} />
        <CardContent sx={{ p: { xs: 2.5, md: 4 }, pt: 0 }}>
          <Box sx={{ display: "flex", gap: 2.5, flexWrap: "wrap", alignItems: "flex-end", mt: -6 }}>
            <Avatar sx={{ width: 104, height: 104, fontSize: 36, fontWeight: 800,
                bgcolor: session.role === "admin" ? "warning.main" : "primary.main",
                border: "4px solid", borderColor: "background.paper" }}>
              {initials}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 240, pb: 0.5 }}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>{profile.name}</Typography>
                <Chip label={session.role === "admin" ? "🛡️ Admin" : "👤 User"} size="small"
                  color={session.role === "admin" ? "warning" : "primary"} sx={{ fontWeight: 700 }} />
              </Box>
              <Typography color="text.secondary">{session.email}</Typography>
              <Typography variant="body2" color="text.secondary">
                📍 {profile.location} · Member since {profile.memberSince}
              </Typography>
            </Box>
            {session.role === "admin" && (
              <Button variant="contained" color="warning" href="#/admin">Admin Dashboard</Button>
            )}
          </Box>
          <Typography sx={{ mt: 2 }}>{profile.bio}</Typography>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {stats.map((st) => (
              <Grid item xs={6} sm={3} key={st.label}>
                <Box sx={{ textAlign: "center", borderRadius: 3, p: 2,
                    bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(77,178,255,.08)" : "rgba(91,46,229,.06)" }}>
                  <Typography variant="h5" sx={{ fontWeight: 900 }}>{st.icon} {st.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{st.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Edit Profile</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Display name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Location" value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Bio" multiline rows={2} value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </Grid>
          </Grid>
          <Button variant="contained" sx={{ mt: 2.5 }} onClick={saveProfile}>Save Profile</Button>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
            Your display name appears in the header, profile menu and on your QR ticket pass.
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 4, mb: 2.5 }}>
        {tabs.map((t) => (
          <Button key={t.id} variant={tab === t.id ? "contained" : "outlined"} onClick={() => setTab(t.id)}>
            {t.label}
          </Button>
        ))}
      </Box>

      {tab === "tickets" && (
        tickets.length === 0 ? (
          <EmptyState icon="🎟️" title="No tickets yet" text="Register for an event and your QR ticket pass will show up here."
            actionLabel="Explore Events" href="#/explore" />
        ) : (
          <Box>
            <Grid container spacing={3}>
              {tickets.map((e) => (
                <Grid item xs={12} sm={6} key={e.id}>
                  <EventCard event={e} state={state} />
                  <Button size="small" variant="outlined" sx={{ mt: 1, minHeight: 38 }}
                    onClick={() => setTicketEvent(ticketEvent && ticketEvent.id === e.id ? null : e)}>
                    {ticketEvent && ticketEvent.id === e.id ? "Hide QR Ticket" : "View QR Ticket"}
                  </Button>
                </Grid>
              ))}
            </Grid>
            {ticketEvent && <TicketPass event={ticketEvent} />}
          </Box>
        )
      )}

      {tab === "liked" && (
        liked.length === 0 ? (
          <EmptyState icon="❤️" title="No liked events yet" text="Tap the heart on any event to save it here."
            actionLabel="Browse Events" href="#/explore" />
        ) : <Feed title="" subtitle="" events={liked} state={state} />
      )}

      {tab === "created" && (
        created.length === 0 ? (
          <EmptyState icon="✨" title="You haven't created an event yet" text="Publish your first event — it appears instantly across Evofy."
            actionLabel="Create an Event" href="#/create-feed" />
        ) : (
          <Grid container spacing={3}>
            {created.map((e) => (
              <Grid item xs={12} sm={6} key={e.id}>
                <EventCard event={e} state={state} />
                <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
                  <Button size="small" variant="outlined" href={`#/edit/${e.id}`}>Edit</Button>
                  <Button size="small" variant="outlined" onClick={() => duplicateMyEvent(e, refresh)}>Duplicate</Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => deleteMyEvent(e, refresh)}>Delete</Button>
                </Box>
              </Grid>
            ))}
          </Grid>
        )
      )}

      {tab === "communities" && (
        joinedCommunities.length === 0 ? (
          <EmptyState icon="🌐" title="No communities joined yet" text="Join a community to discover its events first."
            actionLabel="Browse Communities" href="#/communities" />
        ) : (
          <Grid container spacing={3}>
            {joinedCommunities.map((c) => (
              <Grid item xs={12} sm={6} key={c.name}>
                <Card sx={{ height: "100%", m: 0 }}>
                  <CardContent>
                    <Chip label={c.category} size="small" color="secondary" sx={{ mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>{c.about}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      👥 {(c.members + 1).toLocaleString("en-IN")} members
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                    <Button href={`#/explore?cat=${encodeURIComponent(c.category)}`}>View Events</Button>
                    <Button color="error" onClick={() => leaveCommunity(c.name)}>Leave</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )
      )}

      {tab === "settings" && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Account Settings</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, mt: 2.5, flexWrap: "wrap" }}>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>Dark mode</Typography>
                <Typography variant="body2" color="text.secondary">Saved on this device.</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="body2">{dark ? "On 🌙" : "Off ☀️"}</Typography>
                <Switch checked={!!dark} onChange={toggleDark} inputProps={{ "aria-label": "Dark mode" }} />
              </Box>
            </Box>
            <Divider sx={{ my: 3 }} />
            <Typography sx={{ fontWeight: 700 }}>Change password</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Demo account — the new password is stored in this browser and used at login.
              Default: {session.role === "admin" ? ADMIN_USER.password : DEMO_USER.password}
            </Typography>
            {pwError && <Alert severity="error" sx={{ mb: 2 }}>{pwError}</Alert>}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth type="password" label="Current password" value={pw.current}
                  onChange={(e) => setPw({ ...pw, current: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth type="password" label="New password" value={pw.next}
                  onChange={(e) => setPw({ ...pw, next: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth type="password" label="Confirm new password" value={pw.confirm}
                  onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
              </Grid>
            </Grid>
            <Box sx={{ display: "flex", gap: 1.5, mt: 2.5, flexWrap: "wrap" }}>
              <Button variant="contained" onClick={submitPassword}>Change Password</Button>
              <Button variant="outlined" onClick={() => { resetPassword(); setPwError(""); toast("Password reset to the demo default 🔐"); }}>
                Reset password to default
              </Button>
            </Box>
            <Divider sx={{ my: 3 }} />
            <Button variant="outlined" color="error" size="large" onClick={() => {
              logoutDemo();
              toast("Logged out. See you soon! 👋");
              window.location.hash = "/login";
            }}>
              Log Out
            </Button>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

/* ---------------- Login ---------------- */

export function LoginPage({ dark, toggleDark }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  const doLogin = (em, pw) => {
    setTouched(true);
    if (!em.trim() || !pw) { setError("Please enter your email and password."); return; }
    const account = loginDemo(em, pw);
    if (account) {
      setError("");
      toast(`Welcome back, ${getProfile(account.email).name}! 👋`);
      window.location.hash = account.role === "admin" ? "/admin" : "/home";
    } else {
      setError("Invalid email or password. Use one of the demo accounts shown below.");
    }
  };
  const fillAccount = (account) => { setEmail(account.email); setPassword(effectivePassword(account)); setError(""); };

  return (
    <Box sx={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      p: { xs: 2, md: 4 }, position: "relative",
      background: dark
        ? "linear-gradient(130deg,#0d1020 0%,#241452 55%,#4a0e33 100%)"
        : "linear-gradient(130deg,#1b2a6b 0%,#5b2ee5 50%,#e91e8c 100%)",
    }}>
      {toggleDark && (
        <IconButton onClick={toggleDark} aria-label="Toggle dark mode" title="Dark mode"
          sx={{ position: "absolute", top: 16, right: 16, color: "#fff", bgcolor: "rgba(255,255,255,.16)",
            "&:hover": { bgcolor: "rgba(255,255,255,.3)" } }}>
          {dark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
        </IconButton>
      )}
      <Card sx={{ width: "100%", maxWidth: 880, borderRadius: 4, overflow: "hidden", p: 0, m: 0, boxShadow: 10 }}>
        <Grid container>
          <Grid item xs={12} md={5} sx={{
            color: "#fff", p: { xs: 3, md: 4.5 }, display: "flex", flexDirection: "column", justifyContent: "center",
            backgroundImage: `linear-gradient(180deg, rgba(20,16,70,.55), rgba(90,10,60,.82)), url(${img1})`,
            backgroundSize: "cover", backgroundPosition: "center",
          }}>
            <Typography variant="h3" sx={{ fontWeight: 900 }}>Evofy</Typography>
            <Typography sx={{ mt: 1, opacity: 0.95 }}>
              Event Management System — discover, register and manage events around Mangaluru.
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Typography variant="body2" sx={{ opacity: 0.95 }}>🎟️ QR ticket passes</Typography>
              <Typography variant="body2" sx={{ opacity: 0.95, mt: 0.75 }}>📊 Organiser analytics</Typography>
              <Typography variant="body2" sx={{ opacity: 0.95, mt: 0.75 }}>📅 Calendar &amp; communities</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={7} sx={{ p: { xs: 3, md: 4.5 } }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Welcome back</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>Log in to continue to Evofy.</Typography>
            {error && <Alert severity="error" sx={{ mb: 2.5 }}>{error}</Alert>}
            <TextField
              label="Email" type="email" fullWidth value={email} autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              error={touched && !email.trim()} helperText={touched && !email.trim() ? "Email is required" : " "}
              onKeyDown={(e) => { if (e.key === "Enter") doLogin(email, password); }}
            />
            <TextField
              label="Password" type={showPassword ? "text" : "password"} fullWidth value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              error={touched && !password} helperText={touched && !password ? "Password is required" : " "}
              onKeyDown={(e) => { if (e.key === "Enter") doLogin(email, password); }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"} edge="end">
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button variant="contained" size="large" fullWidth sx={{ mt: 1, fontWeight: 800 }}
              onClick={() => doLogin(email, password)}>
              Log In
            </Button>
            <Box sx={{ mt: 3, p: 2.5, borderRadius: 3, border: "1.5px dashed", borderColor: "primary.main",
                bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(77,178,255,.08)" : "rgba(91,46,229,.06)" }}>
              <Typography sx={{ fontWeight: 800 }}>🧪 Demo accounts — tap to try</Typography>
              {[
                { account: DEMO_USER, label: "👤 User account", hint: "Browse, register, QR tickets, profile" },
                { account: ADMIN_USER, label: "🛡️ Admin account", hint: "Admin dashboard, manage events/users/communities" },
              ].map(({ account, label, hint }) => (
                <Box key={account.email} sx={{ mt: 2, p: 2, borderRadius: 2,
                    bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(255,255,255,.05)" : "rgba(255,255,255,.75)" }}>
                  <Typography sx={{ fontWeight: 800 }}>{label}</Typography>
                  <Typography variant="body2" color="text.secondary">{hint}</Typography>
                  <Typography variant="body2" sx={{ mt: 1, fontFamily: "monospace" }}>
                    Email: {account.email}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                    Password: {account.password}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1.5, mt: 1.5, flexWrap: "wrap" }}>
                    <Button variant="outlined" size="small" onClick={() => fillAccount(account)}>
                      Use {account.role} credentials
                    </Button>
                    <Button variant="contained" size="small" color={account.role === "admin" ? "warning" : "secondary"}
                      onClick={() => doLogin(account.email, effectivePassword(account))}>
                      Login as {account.role}
                    </Button>
                  </Box>
                </Box>
              ))}
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2.5 }}>
              Demo accounts for recruiters and reviewers — no sign-up needed. © 2026 Evofy · Built by Winol Fernandes
            </Typography>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}
