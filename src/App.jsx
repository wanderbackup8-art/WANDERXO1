import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import Footer from './components/Footer/Footer'
import PlanYourTrip from './pages/PlanYourTrip/PlanYourTrip'
import GroupTrip from './pages/GroupTrip/GroupTrip'
import Journeys from './pages/Journeys/Journeys'
import OurStory from './pages/OurStory/OurStory'
import Contact from './pages/Contact/Contact'
import StartPlanning from './pages/StartPlanning/StartPlanning'
import Faq from './pages/Faq/Faq'
import { KonichiwaJapan15thMay } from './pages/KonichiwaJapan15thMay/KonichiwaJapan15thMay'
import ThailandLanternFestival from './pages/ThailandLanternFestival/ThailandLanternFestival'
import { GreekSummer } from './pages/GreekSummer/GreekSummer'
import { Albania } from './pages/Albania/Albania'
import AmalfiCoastWithAmreen from './pages/AmalfiCoastWithAmreen/AmalfiCoastWithAmreen'
import ScrollToTop from './components/ScrollToTop'
import Terms from './pages/Terms/Terms'
import Bachelorette from './pages/Bachlerotte/Bachelorette'
import BachloratesGT from './pages/BachloratesGT/BachloratesGT'
import PrivateTrip from './pages/PrivateTrip/PrivateTrip'
import TurkeyTrip from './pages/TurkeyTrip/TurkeyTrip'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import DestinationDetail from './pages/TripDetail/DestinationDetail'
import HiddenTripGuard from './components/HiddenTripGuard/HiddenTripGuard'

const AppContent = () => {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    return (
        <>
            <ScrollToTop />
            {!isAdmin && <Navbar />}
            <Routes>
                <Route path="/" element={< Home />} />
                <Route path='/grouptrip' element={< GroupTrip />} />
                <Route path='/plan-your-trip' element={< PlanYourTrip />} />
                <Route path='/journeys' element={< Journeys />} />
                <Route path='/our-story' element={< OurStory />} />
                <Route path='/faq' element={< Faq />} />
                <Route path='/contact' element={< Contact />} />
                <Route path="/konichiwaa-japan-15th-may" element={<HiddenTripGuard page="/konichiwaa-japan-15th-may"><KonichiwaJapan15thMay /></HiddenTripGuard>} />
                <Route path="/thailand-lantern-festival" element={<HiddenTripGuard page="/thailand-lantern-festival"><ThailandLanternFestival /></HiddenTripGuard>} />
                <Route path="/greek-summer-19th-25th-june" element={<HiddenTripGuard page="/greek-summer-19th-25th-june"><GreekSummer /></HiddenTripGuard>} />
                <Route path="/albania-with-jasmine" element={<HiddenTripGuard page="/albania-with-jasmine"><Albania /></HiddenTripGuard>} />
                <Route path="/Amalfi-Coast-with-Amreen" element={<HiddenTripGuard page="/Amalfi-Coast-with-Amreen"><AmalfiCoastWithAmreen /></HiddenTripGuard>} />
                {/* <Route path="/turkey-trip-13th-22nd-august" element={<HiddenTripGuard page="/turkey-trip-13th-22nd-august"><TurkeyTrip /></HiddenTripGuard>} /> */}
                <Route path="/terms-and-conditions" element={<Terms />} />
                <Route path="/bachloratesgt" element={< BachloratesGT />} />
                <Route path="/privatetrip" element={< PrivateTrip />} />
                <Route path="/private-trip" element={< PrivateTrip />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/trip/:slug" element={<DestinationDetail />} />
            </Routes>
            {!isAdmin && <Footer />}
        </>
    );
};

const App = () => {
    return (
        <div>
            <Router>
                <AppContent />
            </Router>
        </div>
    )
}

export default App