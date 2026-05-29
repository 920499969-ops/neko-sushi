import { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PageShell from './components/layout/PageShell';
import DishDetail from './components/menu/DishDetail';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ReservePage from './pages/ReservePage';
import StaffLoginPage from './pages/StaffLoginPage';
import StaffDashboard from './pages/StaffDashboard';
import NotFoundPage from './pages/NotFoundPage';
import type { Dish } from './types/dish';

export default function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const openDishDetail = useCallback((dish: Dish) => setSelectedDish(dish), []);
  const closeDishDetail = useCallback(() => setSelectedDish(null), []);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'S') {
        e.preventDefault();
        navigate('/staff');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <>
      <Header />
      <Routes>
        <Route element={<PageShell />}>
          <Route path="/" element={<HomePage onDishClick={openDishDetail} />} />
          <Route path="/menu" element={<MenuPage onDishClick={openDishDetail} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reserve" element={<ReservePage />} />
          <Route path="/staff" element={<StaffLoginPage />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Footer />
      {selectedDish && <DishDetail dish={selectedDish} onClose={closeDishDetail} />}
    </>
  );
}
