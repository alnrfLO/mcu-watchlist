import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { ProgressProvider } from "./context/ProgressContext";
import { ToastProvider } from "./components/Toast/ToastContext";
import Home from "./pages/Home";
import Stats from "./pages/Stats";
import CalendarPage from "./pages/Calendar";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ProgressProvider>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/calendrier" element={<CalendarPage />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
          <Footer />
        </ProgressProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
