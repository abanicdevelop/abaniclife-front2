import { useRolarAteAncora } from "../utils/useRolarAteAncora";
import HeroSection from "../components/HeroSection";
import CultureSection from "../components/CultureSection";
import NewsletterSection from "../components/NewsletterSection";
import MosaicoProdutos from "../components/MosaicoProdutos";
import BreadText from "../components/BreadText";
import HomeVitrine from "../components/home/HomeVitrine";
import HomeDiferenciais from "../components/home/HomeDiferenciais";
import HomeIngredientes from "../components/home/HomeIngredientes";
import HomeNecessidades from "../components/home/HomeNecessidades";
function Home() {
  // Links como "/#cultura" (ex.: "← ABANIC Life" nas matérias) rolam até a seção
  useRolarAteAncora();

  return (
    <div className="  box-border">
      {/* Título da página para leitores de tela e buscadores (o banner já comunica visualmente) */}
      <h1 className="sr-only">ABANIC · Linha de cuidado facial RHADYANCE</h1>
      <HeroSection />
      <BreadText />
      <HomeVitrine />
      <HomeDiferenciais />
      <HomeNecessidades />
      <HomeIngredientes />
      <MosaicoProdutos />
      <CultureSection />
      <NewsletterSection />
    </div>
  );
}

export default Home;
