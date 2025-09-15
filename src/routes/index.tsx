import { createBrowserRouter, Navigate } from "react-router-dom";
import { isValidLocale, defaultLocale } from "@/i18n/locales";
import App from "@/App";
import Homepage from "@/pages/Homepage/index";
import About from "@/pages/About";
import Reviews from "@/pages/Reviews";
import Contacts from "@/pages/Contacts";

// Redirect to default locale if no locale or invalid locale
const LocaleRedirect = ({ params }: { params: any }) => {
  const locale = params.locale;
  
  if (!locale || !isValidLocale(locale)) {
    return <Navigate to={`/${defaultLocale}`} replace />;
  }
  
  return null;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={`/${defaultLocale}`} replace />
  },
  {
    path: "/:locale",
    element: <App />,
    children: [
      {
        index: true,
        element: <Homepage />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "reviews", 
        element: <Reviews />
      },
      {
        path: "contacts",
        element: <Contacts />
      }
    ]
  },
  {
    path: "*",
    element: <Navigate to={`/${defaultLocale}`} replace />
  }
]);