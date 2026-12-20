import { lazy } from "react";
import { Navigate } from "react-router-dom";

/****Layouts*****/
import FullLayout from "../layouts/FullLayout/FullLayout.js";
/****End Layouts*****/

/*****Pages (direct imports: lazy named-export wrappers froze in-app
navigation — URL changed but the previous page stayed on screen)*****/
import {
  HomePage,
  PopularPage,
  ExplorePage,
  AllPage,
  CreateEventPage,
  TechFeedPage,
  CommunitiesPage,
  BestOfPage,
  RulesPage,
  PrivacyPage,
  TermsPage,
} from "../views/events/Events.js";

const Dashboard1 = lazy(() => import("../views/dashboards/Dashboard1.js"));

/*****Tables******/
const BasicTable = lazy(() => import("../views/tables/BasicTable.js"));

// form elements
const ExAutoComplete = lazy(() =>
  import("../views/FormElements/ExAutoComplete.js")
);
const ExButton = lazy(() => import("../views/FormElements/ExButton.js"));
const ExCheckbox = lazy(() => import("../views/FormElements/ExCheckbox.js"));
const ExRadio = lazy(() => import("../views/FormElements/ExRadio.js"));
const ExSlider = lazy(() => import("../views/FormElements/ExSlider.js"));
const ExSwitch = lazy(() => import("../views/FormElements/ExSwitch.js"));
// form layouts
const FormLayouts = lazy(() => import("../views/FormLayouts/FormLayouts.js"));

/*****Routes******/

const ThemeRoutes = [
  {
    path: "/",
    element: <FullLayout />,
    children: [
      { path: "/", element: <Navigate to="home" replace /> },
      { path: "home", element: <HomePage key="home" /> },
      { path: "popular", element: <PopularPage key="popular" /> },
      { path: "explore", element: <ExplorePage key="explore" /> },
      { path: "all", element: <AllPage key="all" /> },
      { path: "create-feed", element: <CreateEventPage key="create-feed" /> },
      { path: "custom-feed/cfs", element: <TechFeedPage key="cfs" /> },
      { path: "communities", element: <CommunitiesPage key="communities" /> },
      { path: "best-of-reddit", element: <BestOfPage key="best" /> },
      { path: "rules", element: <RulesPage key="rules" /> },
      { path: "privacy", element: <PrivacyPage key="privacy" /> },
      { path: "terms", element: <TermsPage key="terms" /> },
      { path: "dashboards/dashboard1", element: <Dashboard1 /> },
      { path: "tables/basic-table", element: <BasicTable /> },
      { path: "form-layouts/form-layouts", element: <FormLayouts /> },
      { path: "form-elements/autocomplete", element: <ExAutoComplete /> },
      { path: "form-elements/button", element: <ExButton /> },
      { path: "form-elements/checkbox", element: <ExCheckbox /> },
      { path: "form-elements/radio", element: <ExRadio /> },
      { path: "form-elements/slider", element: <ExSlider /> },
      { path: "form-elements/switch", element: <ExSwitch /> },
      { path: "*", element: <Navigate to="home" replace /> },
    ],
  },
];

export default ThemeRoutes;
