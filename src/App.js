import React, { Suspense, lazy, useEffect, useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Snackbar, Alert } from "@mui/material";
import { baseTheme } from "./assets/global/Theme-variable";
import FullLayout from "./layouts/FullLayout/FullLayout";
import Spinner from "./views/Spinner/Spinner";
import {
  HomePage, PopularPage, ExplorePage, AllPage, CreateEventPage,
  TechFeedPage, CommunitiesPage, BestOfPage, RulesPage, PrivacyPage, TermsPage,
  EventDetailPage, EditEventPage, MyEventsPage, CalendarPage, AnalyticsPage,
  LoginPage, AdminPage, ProfilePage, getSession,
} from "./views/events/Events";

const Dashboard1 = lazy(() => import("./views/dashboards/Dashboard1.js"));
const BasicTable = lazy(() => import("./views/tables/BasicTable.js"));
const FormLayouts = lazy(() => import("./views/FormLayouts/FormLayouts.js"));
const ExAutoComplete = lazy(() => import("./views/FormElements/ExAutoComplete.js"));
const ExButton = lazy(() => import("./views/FormElements/ExButton.js"));
const ExCheckbox = lazy(() => import("./views/FormElements/ExCheckbox.js"));
const ExRadio = lazy(() => import("./views/FormElements/ExRadio.js"));
const ExSlider = lazy(() => import("./views/FormElements/ExSlider.js"));
const ExSwitch = lazy(() => import("./views/FormElements/ExSwitch.js"));

const PAGES = {
  "/home": HomePage,
  "/popular": PopularPage,
  "/explore": ExplorePage,
  "/all": AllPage,
  "/create-feed": CreateEventPage,
  "/custom-feed/cfs": TechFeedPage,
  "/communities": CommunitiesPage,
  "/best-of-reddit": BestOfPage,
  "/my-events": MyEventsPage,
  "/calendar": CalendarPage,
  "/analytics": AnalyticsPage,
  "/admin": AdminPage,
  "/profile": ProfilePage,
  "/rules": RulesPage,
  "/privacy": PrivacyPage,
  "/terms": TermsPage,
  "/dashboards/dashboard1": Dashboard1,
  "/tables/basic-table": BasicTable,
  "/form-layouts/form-layouts": FormLayouts,
  "/form-elements/autocomplete": ExAutoComplete,
  "/form-elements/button": ExButton,
  "/form-elements/checkbox": ExCheckbox,
  "/form-elements/radio": ExRadio,
  "/form-elements/slider": ExSlider,
  "/form-elements/switch": ExSwitch,
};

const currentPath = () => window.location.hash.replace(/^#/, "") || "/home";

const resolvePage = (path) => {
  const [cleanPath, queryString] = path.split("?");
  if (cleanPath === "/profile" && queryString) {
    const params = new URLSearchParams(queryString);
    return { Page: ProfilePage, props: { initialTab: params.get("tab") || "tickets" } };
  }
  if (cleanPath === "/explore" && queryString) {
    const params = new URLSearchParams(queryString);
    return { Page: ExplorePage, props: { initialQ: params.get("q") || "", initialCat: params.get("cat") || "All" } };
  }
  if (PAGES[cleanPath]) return { Page: PAGES[cleanPath], props: {} };
  const eventMatch = cleanPath.match(/^\/event\/(.+)$/);
  if (eventMatch) return { Page: EventDetailPage, props: { id: decodeURIComponent(eventMatch[1]) } };
  const editMatch = cleanPath.match(/^\/edit\/(.+)$/);
  if (editMatch) return { Page: EditEventPage, props: { id: decodeURIComponent(editMatch[1]) } };
  return { Page: HomePage, props: {} };
};

const App = () => {
  const [path, setPath] = useState(currentPath);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("evofy-dark") === "1"; } catch { return false; }
  });
  const [toastMsg, setToastMsg] = useState("");
  const [user, setUser] = useState(() => getSession());

  useEffect(() => {
    const onHashChange = () => {
      setPath(currentPath());
      window.scrollTo(0, 0);
    };
    const onToast = (e) => setToastMsg(String(e.detail || ""));
    const onAuth = () => setUser(getSession());
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("evofy-toast", onToast);
    window.addEventListener("evofy-auth", onAuth);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("evofy-toast", onToast);
      window.removeEventListener("evofy-auth", onAuth);
    };
  }, []);

  const toggleDark = () => {
    setDark((d) => {
      const next = !d;
      try { localStorage.setItem("evofy-dark", next ? "1" : "0"); } catch {}
      window.dispatchEvent(new CustomEvent("evofy-toast", { detail: next ? "Dark mode on 🌙" : "Light mode on ☀️" }));
      return next;
    });
  };

  const theme = useMemo(() => createTheme(baseTheme, {
    palette: dark ? {
      mode: "dark",
      primary: { main: "#4db2ff", light: "#123a5c" },
      secondary: { main: "#8fb8ff" },
      background: { default: "#12141c", paper: "#1c1f2b" },
      text: { primary: "#f2f4fa", secondary: "#a7aec2" },
    } : {
      mode: "light",
      background: { default: "#f7f8fc", paper: "#ffffff" },
    },
  }), [dark]);

  const cleanPath = path.split("?")[0];
  useEffect(() => {
    if (!user && cleanPath !== "/login") window.location.hash = "/login";
    else if (user && cleanPath === "/login" && currentPath() === "/login") {
      window.location.hash = user.role === "admin" ? "/admin" : "/home";
    }
  }, [user, cleanPath]);

  const { Page, props } = resolvePage(path);
  const showLogin = !user || cleanPath === "/login";
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {showLogin ? (
        <LoginPage dark={dark} toggleDark={toggleDark} />
      ) : (
        <FullLayout dark={dark} toggleDark={toggleDark}>
          <Suspense key={path} fallback={<Spinner />}>
            <Page key={path} dark={dark} toggleDark={toggleDark} {...props} />
          </Suspense>
        </FullLayout>
      )}
      <Snackbar
        open={!!toastMsg}
        autoHideDuration={3200}
        onClose={() => setToastMsg("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setToastMsg("")} sx={{ fontWeight: 600 }}>
          {toastMsg}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
};

export default App;
