import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import MainLayout from "../components/layout/MainLayout";

import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Officials from "../pages/Officials";
import Statistik from "../pages/Statistik";
import Berita from "../pages/Berita";
import Umkm from "../pages/Umkm";
import Cctv from "../pages/Cctv";
import PengajuanDokumen from "../pages/PengajuanDokumen";
import VillageMapPage from "../pages/VillageMapPage";

// Admin Pages
import AdminLogin from "../pages/admin/AdminLogin";
import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminWarga from "../pages/admin/AdminWarga";
import AdminAparat from "../pages/admin/AdminAparat";
import AdminLaporan from "../pages/admin/AdminLaporan";
import AdminUmkm from "../pages/admin/AdminUmkm";
import AdminBerita from "../pages/admin/AdminBerita";

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* PUBLIC PORTAL ROUTES */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/profil"
          element={
            <MainLayout>
              <Profile />
            </MainLayout>
          }
        />

        <Route
          path="/aparat"
          element={
            <MainLayout>
              <Officials />
            </MainLayout>
          }
        />

        <Route
          path="/statistik"
          element={
            <MainLayout>
              <Statistik />
            </MainLayout>
          }
        />

        <Route
          path="/berita"
          element={
            <MainLayout>
              <Berita />
            </MainLayout>
          }
        />

        <Route
          path="/umkm"
          element={
            <MainLayout>
              <Umkm />
            </MainLayout>
          }
        />

        <Route
          path="/cctv"
          element={
            <MainLayout>
              <Cctv />
            </MainLayout>
          }
        />

        <Route
          path="/pengajuandokumen"
          element={
            <MainLayout>
              <PengajuanDokumen />
            </MainLayout>
          }
        />

        <Route
          path="/village-map"
          element={
            <MainLayout>
              <VillageMapPage />
            </MainLayout>
          }
        />

        {/* ADMIN DASHBOARD ROUTES */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="warga" element={<AdminWarga />} />
          <Route path="aparat" element={<AdminAparat />} />
          <Route path="laporan" element={<AdminLaporan />} />
          <Route path="umkm" element={<AdminUmkm />} />
          <Route path="berita" element={<AdminBerita />} />
          <Route path="peta" element={<VillageMapPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
