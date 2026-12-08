import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "./i18n/index.jsx";
import { languages } from "./i18n/languages.js";
import Home from "./pages/Home.jsx";
import Impressum from "./pages/Impressum.jsx";
import Datenschutz from "./pages/Datenschutz.jsx";
import NotFound from "./pages/NotFound.jsx";

// Routes: German at "/", other languages under "/en", "/ru", "/ua".
const pageRoutes = [
  { path: "", element: <Home /> },
  { path: "impressum", element: <Impressum /> },
  { path: "datenschutz", element: <Datenschutz /> },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {languages.flatMap((lang) =>
          pageRoutes.map((route) => {
            const path = "/" + [lang.path, route.path].filter(Boolean).join("/");
            return (
              <Route
                key={`${lang.code}-${route.path}`}
                path={path}
                element={<I18nProvider lang={lang.code}>{route.element}</I18nProvider>}
              />
            );
          }),
        )}
        {languages
          .filter((lang) => lang.path)
          .map((lang) => (
            <Route
              key={`${lang.code}-404`}
              path={`/${lang.path}/*`}
              element={
                <I18nProvider lang={lang.code}>
                  <NotFound />
                </I18nProvider>
              }
            />
          ))}
        <Route
          path="*"
          element={
            <I18nProvider lang="de">
              <NotFound />
            </I18nProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
