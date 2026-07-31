import Hero from "../components/home/Hero";
import Sambutan from "../components/home/Sambutan";
import QuickAccess from "../components/home/QuickAccess";
import PotensiDesa from "../components/home/PotensiDesa";
import StatistikSingkat from "../components/home/StatistikSingkat";
import BeritaTerbaru from "../components/home/BeritaTerbaru";
import UmkmUnggulan from "../components/home/UmkmUnggulan";
import CctvPreview from "../components/home/CctvPreview";
import CtaDokumen from "../components/home/CtaDokumen";

const Home = () => {
  return (
    <>
      <Hero />
      <Sambutan />
      <QuickAccess />
      <PotensiDesa />
      <StatistikSingkat />
      <BeritaTerbaru />
      <UmkmUnggulan />
      <CctvPreview />
      <CtaDokumen />
    </>
  );
};

export default Home;
