import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { I18nextProvider, initReactI18next } from "react-i18next";
import i18n from "i18next";
import { BrowserRouter } from "react-router-dom";

import vi from "./locales/vi.json";
import en from "./locales/en.json";
import { Provider } from "react-redux";
import { store } from "./store";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en
    },
    vi: {
      translation: vi
    }
  },
  lng: "vi", // Set the default language
  fallbackLng: "en" // Fallback language in case translation is missing
});

const root = document.getElementById("root");

if (root)
  createRoot(root).render(
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <I18nextProvider i18n={i18n}>
            <App />
          </I18nextProvider>
        </BrowserRouter>
      </Provider>
    </StrictMode>
  );
