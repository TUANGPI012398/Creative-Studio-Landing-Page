import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./Home";
import { ServicesPage } from "./ServicesPage";
import { AboutPage } from "./AboutPage";
import { PricingPage } from "./PricingPage";
import { ContactPage } from "./ContactPage";
import { BookCallPage } from "./BookCallPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: ServicesPage },
      { path: "about", Component: AboutPage },
      { path: "pricing", Component: PricingPage },
      { path: "contact", Component: ContactPage },
      { path: "book-call", Component: BookCallPage },
    ],
  },
]);