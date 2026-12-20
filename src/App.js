import React, { Suspense, lazy, useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "@mui/material/styles";
import { baseTheme } from "./assets/global/Theme-variable";
import FullLayout from "./layouts/FullLayout/FullLayout";
import Spinner from "./views/Spinner/Spinner";
import {
  HomePage, PopularPage, ExplorePage, AllPage, CreateEventPage,
  TechFeedPage, CommunitiesPage, BestOfPage, RulesPage, PrivacyPage, TermsPage,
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

const currentPath = () => {
  const path = window.location.hash.replace(/^#/, "") || "/home";
  return PAGES[path] ? path : "/home";
};

const App = () => {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onHashChange = () => {
      setPath(currentPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  const Page = PAGES[path];
  return (
    <ThemeProvider theme={baseTheme}>
      <FullLayout>
        <Suspense key={path} fallback={<Spinner />}>
          <Page key={path} />
        </Suspense>
      </FullLayout>
    </ThemeProvider>
  );
};

export default App;
