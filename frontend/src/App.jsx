import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import PropertyDetails from './pages/PropertyDetails';
import CityProperties from './pages/CityProperties';
import SearchProperties from './pages/SearchProperties';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminAddProperty from './pages/AdminAddProperty';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Routes>
        {/* Property Details Page (has its own header & footer) */}
        <Route path="/property/:id" element={<PropertyDetails />} />

        {/* Admin Pages (standalone layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/properties/new" element={<AdminAddProperty />} />

        {/* All other pages use the default Header + Footer layout */}
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
              <Header />
              <main className="flex-grow pt-16">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/city/:cityName" element={<CityProperties />} />
                  <Route path="/search" element={<SearchProperties />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
