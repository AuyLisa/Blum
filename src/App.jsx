import { Routes, Route } from "react-router-dom";
import HomeHeader from "./components/HomeHeader";
import Hero from "./components/Hero";
import Bestsellers1 from "./components/Bestsellers1";
import Bestsellers2 from "./components/Bestsellers2";
import Bestsellers3 from "./components/Bestsellers3";
import Catalog from "./components/Catalog";
import FlowerPage from "./components/FlowerPage";
import SweetPage from "./components/SweetPage";
import CardPage from "./components/CardPage";
import ToyPage from "./components/ToyPage";
import Services from "./components/Services";
import WeddingPage from "./components/WeddingPage";
import Questions from "./components/Questions";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import "./App.css";
import ScrollToHash from "./components/ScrollToHash";

export default function App() {
  return (
    <div className="page">
      <HomeHeader />

      <main>
        <ScrollToHash />
        <Routes>
          {/* Главная */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Bestsellers1 />
                <Catalog />
                <Services />
                <Questions />
                <Contacts />
              </>
            }
          />

          {/* Страница букета   101 102 ...*/}
          <Route path="/flower/:id" element={<FlowerPage />} />
          <Route path="/sweet/:id" element={<SweetPage />} />
          <Route path="/card/:id" element={<CardPage />} />
          <Route path="/toy/:id" element={<ToyPage />} />

          {/* Бестселлеры — цепочка */}
          <Route path="/bestsellers" element={<Bestsellers1 />} />
          <Route path="/bestsellers/2" element={<Bestsellers2 />} />
          <Route path="/bestsellers/3" element={<Bestsellers3 />} />

          <Route path="/wedding" element={<WeddingPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
