import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NewsListPage from "./pages/NewsListPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import EventsListPage from "./pages/EventsListPage";
import EventDetailPage from "./pages/EventDetailPage";
import AboutPage from "./pages/AboutPage";
import MembersPage from "./pages/MembersPage";
import NotFoundPage from "./pages/NotFoundPage";
import MagazineListPage from "./pages/MagazineListPage";
import MagazineIssuePage from "./pages/MagazineIssuePage";
import ContactPage from "./pages/ContactPage";
import ProfessorsPage from "./pages/ProfessorsPage";
import HonorsPage from "./pages/HonorsPage";
import Layout from "./components/Layout/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<NewsListPage />} />
          <Route path="/news/:slug" element={<NewsDetailPage />} />
          <Route path="/events" element={<EventsListPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/magazine" element={<MagazineListPage />} />
          <Route path="/magazine/:slug" element={<MagazineIssuePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/professors" element={<ProfessorsPage />} />
          <Route path="/honors" element={<HonorsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;