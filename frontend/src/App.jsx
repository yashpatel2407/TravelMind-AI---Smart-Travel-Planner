import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import AIPlanner from "./pages/AIPlanner";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Authentication & Dashboard Pages imports
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import Unauthorized from "./pages/Unauthorized";
import MyTrips from "./pages/MyTrips";
import DestinationExplorer from "./pages/DestinationExplorer";
import DestinationDetails from "./pages/DestinationDetails";
import Weather from "./pages/Weather";
import AdminDashboard from "./pages/AdminDashboard";
import MLPredictions from "./pages/MLPredictions";
import GlobalSearch from "./pages/GlobalSearch";
import TravelMapPage from "./pages/TravelMapPage";
import Recommendations from "./pages/Recommendations";
import ExpenseTracker from "./pages/ExpenseTracker";

// Guards & Context imports
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import DashboardLayout from "./components/DashboardLayout";

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased transition-colors duration-300">
            {/* Sticky Header Navigation */}
            <Navbar />
            
            {/* Scroll To Top helper floating button */}
            <ScrollToTop />
            
            {/* Main Routed Page content container */}
            <div className="flex-grow">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<RouteScroller><Destinations /></RouteScroller>} />
              <Route path="/about" element={<RouteScroller><About /></RouteScroller>} />
              <Route path="/contact" element={<RouteScroller><Contact /></RouteScroller>} />
              
              {/* Authentication Routes */}
              <Route path="/login" element={<RouteScroller><Login /></RouteScroller>} />
              <Route path="/register" element={<RouteScroller><Register /></RouteScroller>} />
              <Route path="/forgot-password" element={<RouteScroller><ForgotPassword /></RouteScroller>} />
              <Route path="/unauthorized" element={<RouteScroller><Unauthorized /></RouteScroller>} />

              {/* Protected User Routes (Wrapped in Dashboard Sidebar Layout) */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <Dashboard />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-trips"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <MyTrips />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/expense-tracker"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <ExpenseTracker />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/expenses"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <ExpenseTracker />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/weather"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <Weather />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ml-predictions"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <MLPredictions />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recommendations"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <Recommendations />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/global-search"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <GlobalSearch />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/map"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <TravelMapPage />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <Profile />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-profile"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <EditProfile />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/change-password"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <RouteScroller>
                        <ChangePassword />
                      </RouteScroller>
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* General Core Features */}
              <Route
                path="/planner"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <AIPlanner />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ai-planner"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <AIPlanner />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/explorer"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <DestinationExplorer />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/destination/:id"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <DestinationDetails />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/destinations/:id"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <DestinationDetails />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <RouteScroller>
                      <AdminDashboard />
                    </RouteScroller>
                  </ProtectedRoute>
                }
              />

              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  </ErrorBoundary>
  );
}

// Wrapper component to scroll to top on route change
const RouteScroller = ({ children }) => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return children;
};

export default App;
