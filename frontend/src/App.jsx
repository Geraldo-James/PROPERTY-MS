
import { Routes, Route } from "react-router-dom";

import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/hero.jsx";
import TrustedPartnersSection from "./components/TrustedPartnersSections.jsx";
import FeaturesSection from "./components/FeaturesSection.jsx";
import FeaturedProperties from "./components/PropertyCard.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Home_Footer from "./components/footer.jsx";
import AboutPage from "./components/about.jsx";
import HomeCallToAction from "./components/HomeCallToAction.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Features from "./components/features.jsx";
import PricingPage from "./components/pricing.jsx";
import ContactPage from "./components/contact.jsx";
import LoginPage from "./components/login.jsx";
import RegisterPage from "./components/register.jsx";
import PropertiesPage from "./components/properties.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleBasedRoute from "./components/RoleBasedRoute.jsx";
import LandlordDashboard from "./components/LandlordDashboard.jsx";
import TenantDashboard from "./components/TenantDashboard.jsx";

function App() {
    return (
        <>
            <nav>
                {/* <Navbar /> */}
                <ScrollToTop />
            </nav>

            <main>
                <Routes>
                    {/* PUBLIC ROUTES */}

                    <Route
                        path="/"
                        element={
                            <>
                                <section>
                                    <Hero />
                                </section>

                                <section>
                                    <TrustedPartnersSection />
                                    <FeaturedProperties />
                                    <FeaturesSection />
                                    <Testimonials />
                                    <HomeCallToAction />
                                </section>
                            </>
                        }
                    />

                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/features" element={<Features />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/properties" element={<PropertiesPage />} />


                    {/* AUTHENTICATED ROUTES */}

                    <Route element={<ProtectedRoute />}>
                        
                        {/* LANDLORD ROUTES */}

                        <Route element={<RoleBasedRoute allowedRoles={["landlord"]} />}>
                            <Route
                                path="/landlord/dashboard"
                                element={<LandlordDashboard />}
                            />
                        </Route>


                        {/* TENANT ROUTES */}

                        <Route element={<RoleBasedRoute allowedRoles={["tenant"]} />}>
                            <Route
                                path="/tenant/dashboard"
                                element={<TenantDashboard />}
                            />
                        </Route>
                        

                        <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
                            <Route
                                path="/admin/dashboard"
                                element={<AdminDashboard />}
                            />
                        </Route>

                       </Route>
                </Routes>
            </main>

            <footer>
                <Home_Footer />
            </footer>
        </>
    );
}

export default App;
