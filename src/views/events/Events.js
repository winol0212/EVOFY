import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Grid,
  MenuItem, TextField, Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import img1 from "../../assets/images/blog/blog-img1.jpg";
import img2 from "../../assets/images/blog/blog-img2.jpg";
import img3 from "../../assets/images/blog/blog-img3.jpg";
import img5 from "../../assets/images/big/img5.jpg";
import img6 from "../../assets/images/big/img6.jpg";
import img7 from "../../assets/images/big/img7.jpg";
import socialbg from "../../assets/images/big/socialbg.jpg";

const CATEGORIES = ["Tech", "Cultural", "Sports", "Workshop", "College", "Music"];

const SEED = [
  { id: "e1", title: "HackMangaluru 2026 — 24 Hour Hackathon", category: "Tech", date: "2027-01-16", venue: "St. Agnes College, Mangaluru", description: "Build, pitch and demo in 24 hours. Teams of 2–4, mentors from local startups, prizes for the top three hacks.", attendees: 342, likes: 218, rating: 4.9, image: img1, organizer: "MCA Department" },
  { id: "e2", title: "Coastal Cultural Fest — Nritya 2027", category: "Cultural", date: "2027-02-05", venue: "St. Aloysius College Auditorium", description: "Dance, music, fashion walk and street play competitions celebrating Tulu Nadu culture.", attendees: 860, likes: 540, rating: 4.8, image: img2, organizer: "Cultural Committee" },
  { id: "e3", title: "Data Analytics with Python Workshop", category: "Workshop", date: "2027-01-23", venue: "PG Computer Lab, St. Agnes College", description: "Hands-on session on Pandas, SQL and Tableau dashboards with a real retail dataset. Bring your laptop.", attendees: 128, likes: 164, rating: 4.9, image: img3, organizer: "Data Science Club" },
  { id: "e4", title: "Inter-College Cricket Tournament", category: "Sports", date: "2027-02-12", venue: "Nehru Maidan, Mangaluru", description: "T20 knockout tournament between 16 colleges from Dakshina Kannada. Registrations open for squads of 15.", attendees: 415, likes: 301, rating: 4.7, image: img5, organizer: "Sports Council" },
  { id: "e5", title: "React & Modern Web Dev Bootcamp", category: "Tech", date: "2027-01-30", venue: "Innovation Hub, Kadri", description: "Two-day bootcamp: React hooks, routing, Material UI and deploying your first full-stack app.", attendees: 203, likes: 187, rating: 4.8, image: img6, organizer: "DevMangaluru" },
  { id: "e6", title: "Beach Cleanup & Awareness Drive", category: "College", date: "2027-01-10", venue: "Panambur Beach", description: "Join NSS volunteers for a sunrise beach cleanup followed by a plastic-awareness talk.", attendees: 176, likes: 142, rating: 4.6, image: img7, organizer: "NSS Unit" },
  { id: "e7", title: "Yakshagana Night — Bayalata", category: "Cultural", date: "2027-02-20", venue: "Town Hall, Mangaluru", description: "A traditional Yakshagana performance with live chende and maddale, open to all students.", attendees: 520, likes: 388, rating: 4.9, image: socialbg, organizer: "Heritage Club" },
  { id: "e8", title: "Career Fair & Internship Expo", category: "College", date: "2027-02-27", venue: "St. Agnes College Main Hall", description: "Meet 25+ companies hiring interns in data analytics, web development and IT support.", attendees: 640, likes: 402, rating: 4.7, image: img2, organizer: "Placement Cell" },
  { id: "e9", title: "Acoustic Evening — Open Mic", category: "Music", date: "2027-01-18", venue: "Café by the Coast, Bejai", description: "Open mic for singers and instrumentalists. Register to perform or just come and listen.", attendees: 94, likes: 121, rating: 4.5, image: img3, organizer: "Music Society" },
];

const COMMUNITIES = [
  { name: "DevMangaluru", members: 2840, about: "Developers, hackathons and tech meetups across Mangaluru.", category: "Tech" },
  { name: "Data Science Club", members: 1120, about: "Python, SQL, dashboards and analytics workshops.", category: "Workshop" },
  { name: "Cultural Committee", members: 1965, about: "Fests, dance, drama and heritage events on campus.", category: "Cultural" },
  { name: "Sports Council", members: 1430, about: "Tournaments, trials and fitness drives.", category: "Sports" },
  { name: "Music Society", members: 780, about: "Open mics, gigs and jam sessions.", category: "Music" },
  { name: "NSS Unit", members: 905, about: "Community service, cleanups and awareness drives.", category: "College" },
];

const load = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

export const getEvents = () => [...load("evofy-created", []), ...SEED];

function useEventState() {
  const [joined, setJoined] = useState(() => load("evofy-joined", []));
  const [liked, setLiked] = useState(() => load("evofy-liked", []));
  const toggle = (list, setList, key, id) => {
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    setList(next); save(key, next);
  };
  return {
    joined, liked,
    toggleJoin: (id) => toggle(joined, setJoined, "evofy-joined", id),
    toggleLike: (id) => toggle(liked, setLiked, "evofy-liked", id),
  };
}

const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

function EventCard({ event, state }) {
  const isJoined = state.joined.includes(event.id);
  const isLiked = state.liked.includes(event.id);
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {event.image ? (
        <CardMedia component="img" height="160" image={event.image} alt={event.title} />
      ) : (
        <Box sx={{ height: 160, background: "linear-gradient(135deg,#7b2ff7,#f107a3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 22, p: 2, textAlign: "center" }}>{event.category}</Box>
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Chip label={event.category} size="small" color="primary" sx={{ mb: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.25 }}>{event.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          📅 {fmtDate(event.date)} · 📍 {event.venue}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>{event.description}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          👥 {event.attendees + (isJoined ? 1 : 0)} attending · ⭐ {event.rating} · by {event.organizer}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
        <Button variant={isJoined ? "outlined" : "contained"} onClick={() => state.toggleJoin(event.id)}>
          {isJoined ? "Registered ✓" : "Join / Register"}
        </Button>
        <Button onClick={() => state.toggleLike(event.id)} startIcon={isLiked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}>
          {event.likes + (isLiked ? 1 : 0)}
        </Button>
      </CardActions>
    </Card>
  );
}

function Feed({ title, subtitle, events }) {
  const state = useEventState();
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>{title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>{subtitle}</Typography>
      {events.length === 0 ? (
        <Typography>No events found. Try another search or create one!</Typography>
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

export const HomePage = () => (
  <Feed title="Home — Upcoming Events" subtitle="Events happening around Mangaluru. Join one, or create your own from the sidebar."
    events={[...getEvents()].sort((a, b) => a.date.localeCompare(b.date))} />
);

export const PopularPage = () => (
  <Feed title="Popular Events" subtitle="Most attended and most liked events first."
    events={[...getEvents()].sort((a, b) => (b.attendees + b.likes) - (a.attendees + a.likes))} />
);

export const AllPage = () => (
  <Feed title="All Events" subtitle="Every event on Evofy."
    events={getEvents()} />
);

export const BestOfPage = () => (
  <Feed title="Best of Events" subtitle="Top-rated events, loved by attendees."
    events={[...getEvents()].sort((a, b) => b.rating - a.rating || b.likes - a.likes)} />
);

export function ExplorePage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const events = useMemo(() => getEvents().filter((e) =>
    (cat === "All" || e.category === cat) &&
    (e.title + e.venue + e.description + e.organizer).toLowerCase().includes(q.toLowerCase())
  ), [q, cat]);
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Explore Events</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>Search by name, venue or organizer, and filter by category.</Typography>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
        <TextField label="Search events" value={q} onChange={(e) => setQ(e.target.value)} sx={{ minWidth: 260 }} />
        <TextField select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} sx={{ minWidth: 180 }}>
          {["All", ...CATEGORIES].map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Box>
      <Feed title="" subtitle={`${events.length} event(s) found`} events={events} />
    </Box>
  );
}

export function CreateEventPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "Tech", date: "", venue: "", description: "", image: "", organizer: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = () => {
    if (!form.title.trim() || !form.date || !form.venue.trim()) {
      setError("Please fill in the event title, date and venue."); return;
    }
    const event = {
      id: "u" + Date.now(), title: form.title.trim(), category: form.category, date: form.date,
      venue: form.venue.trim(), description: form.description.trim() || "No description provided.",
      image: form.image.trim() || null, organizer: form.organizer.trim() || "You",
      attendees: 1, likes: 0, rating: 5.0,
    };
    save("evofy-created", [event, ...load("evofy-created", [])]);
    save("evofy-joined", [...new Set([...load("evofy-joined", []), event.id])]);
    navigate("/home");
  };
  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Create a New Event</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Fill in the details — your event appears instantly in Home, All and Explore.</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><TextField fullWidth label="Event title *" value={form.title} onChange={set("title")} /></Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth select label="Category" value={form.category} onChange={set("category")}>
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth type="date" label="Date *" InputLabelProps={{ shrink: true }} value={form.date} onChange={set("date")} /></Grid>
        <Grid item xs={12}><TextField fullWidth label="Venue *" value={form.venue} onChange={set("venue")} /></Grid>
        <Grid item xs={12}><TextField fullWidth multiline rows={3} label="Description" value={form.description} onChange={set("description")} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Organizer / community" value={form.organizer} onChange={set("organizer")} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Image URL (optional)" value={form.image} onChange={set("image")} /></Grid>
      </Grid>
      {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
      <Button variant="contained" size="large" sx={{ mt: 3 }} onClick={submit}>Publish Event</Button>
    </Box>
  );
}

export function CommunitiesPage() {
  const [joinedComm, setJoinedComm] = useState(() => load("evofy-communities", []));
  const toggle = (name) => {
    const next = joinedComm.includes(name) ? joinedComm.filter((x) => x !== name) : [...joinedComm, name];
    setJoinedComm(next); save("evofy-communities", next);
  };
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>Communities</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Join a community to discover its events first.</Typography>
      <Grid container spacing={3}>
        {COMMUNITIES.map((c) => (
          <Grid item xs={12} sm={6} lg={4} key={c.name}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Chip label={c.category} size="small" color="secondary" sx={{ mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{c.about}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  👥 {(c.members + (joinedComm.includes(c.name) ? 1 : 0)).toLocaleString("en-IN")} members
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
    "Events you create, join or like are stored only in your own browser (localStorage) — nothing is sent to a server.",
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
