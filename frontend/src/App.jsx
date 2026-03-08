import { Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import CoworkingPlansPage from "./pages/CoworkingPlansPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import { Toaster } from "react-hot-toast";
import IndividualPlanPage from "./pages/IndividualPlanPage.jsx";
import ScrollToTop from "./lib/ScrollToTop.jsx";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  const location = useLocation();

  // Hide marketing nav/footer on admin routes.
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="bg-white">
      <ScrollToTop />

      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coworkingplans" element={<CoworkingPlansPage />} />
        <Route path="/coworkingplans/:planid" element={<IndividualPlanPage />}/>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contactus" element={<ContactUsPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {!isAdminPage && <Footer />}

      <Toaster />
    </div>
  );
}

export default App;
