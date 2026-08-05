import Hero from "../components/home/Hero";
import Sambutan from "../components/home/Sambutan";
import QuickAccess from "../components/home/QuickAccess";
import PotensiDesa from "../components/home/PotensiDesa";
import StatistikSingkat from "../components/home/StatistikSingkat";
import DestinasiKategori from "../components/home/DestinasiKategori";
import BookingTiket from "../components/home/BookingTiket";
import BeritaTerbaru from "../components/home/BeritaTerbaru";
import UmkmUnggulan from "../components/home/UmkmUnggulan";
import CctvPreview from "../components/home/CctvPreview";
import PetaWilayah from "../components/home/PetaWilayah";
import TestimoniPengunjung from "../components/home/TestimoniPengunjung";
import CtaDokumen from "../components/home/CtaDokumen";

const Home = () => {
  return (
    <>
      <Hero />
      <Sambutan />
      <QuickAccess />
      <DestinasiKategori />
      <BookingTiket />
      <PotensiDesa />
      <StatistikSingkat />
      <BeritaTerbaru />
      <UmkmUnggulan />
      <CctvPreview />
      <PetaWilayah />
      <TestimoniPengunjung />
      <CtaDokumen />
    </>
  );
};

export default Home;
