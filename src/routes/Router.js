import { lazy } from "react";
import { Navigate } from "react-router-dom";

/****Layouts*****/
const FullLayout = lazy(() => import("../layouts/FullLayout/FullLayout.js"));
/****End Layouts*****/

/*****Pages******/
const Dashboard1 = lazy(() => import("../views/dashboards/Dashboard1.js"));
const Events = () => import("../views/events/Events.js");
const HomePage = lazy(() => Events().then((m) => ({ default: m.HomePage })));
const PopularPage = lazy(() => Events().then((m) => ({ default: m.PopularPage })));
const ExplorePage = lazy(() => Events().then((m) => ({ default: m.ExplorePage })));
const AllPage = lazy(() => Events().then((m) => ({ default: m.AllPage })));
const CreateEventPage = lazy(() => Events().then((m) => ({ default: m.CreateEventPage })));
const TechFeedPage = lazy(() => Events().then((m) => ({ default: m.TechFeedPage })));
const CommunitiesPage = lazy(() => Events().then((m) => ({ default: m.CommunitiesPage })));
const BestOfPage = lazy(() => Events().then((m) => ({ default: m.BestOfPage })));
const RulesPage = lazy(() => Events().then((m) => ({ default: m.RulesPage })));
const PrivacyPage = lazy(() => Events().then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => Events().then((m) => ({ default: m.TermsPage })));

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
      { path: "/", element: <Navigate to="home" /> },
      { path: "home", element: <HomePage /> },
      { path: "popular", element: <PopularPage /> },
      { path: "explore", element: <ExplorePage /> },
      { path: "all", element: <AllPage /> },
      { path: "create-feed", element: <CreateEventPage /> },
      { path: "custom-feed/cfs", element: <TechFeedPage /> },
      { path: "communities", element: <CommunitiesPage /> },
      { path: "best-of-reddit", element: <BestOfPage /> },
      { path: "rules", element: <RulesPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      { path: "terms", element: <TermsPage /> },
      { path: "*", element: <Navigate to="home" /> },
      { path: "dashboards/dashboard1", exact: true, element: <Dashboard1 /> },
      { path: "tables/basic-table", element: <BasicTable /> },
      { path: "/form-layouts/form-layouts", element: <FormLayouts /> },
      { path: "/form-elements/autocomplete", element: <ExAutoComplete /> },
      { path: "/form-elements/button", element: <ExButton /> },
      { path: "/form-elements/checkbox", element: <ExCheckbox /> },
      { path: "/form-elements/radio", element: <ExRadio /> },
      { path: "/form-elements/slider", element: <ExSlider /> },
      { path: "/form-elements/switch", element: <ExSwitch /> },
    ],
  },
];

export default ThemeRoutes;
