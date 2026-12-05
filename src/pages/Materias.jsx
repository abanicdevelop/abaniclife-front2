import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SectionLabel } from "../components/design-system/SectionLabel";
import { ArticleCard } from "../components/CultureSection";
import { articles } from "../data/articles";
import { ROTAS } from "../data/rotas";
import { DURACAO } from "../utils/motion";

/** /blog: todas as matérias da ABANIC Life, com os mesmos cartões da home (mesma fonte de dados). */
const Materias = () => (
  <div style={{ backgroundColor: "var(--abanic-cream)" }}>
    <section className="page-container pt-32 md:pt-40 pb-24">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { duration: DURACAO } }}>
        <SectionLabel meta={`${articles.length} matérias`}>ABANIC Life</SectionLabel>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-8">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: "var(--weight-light)",
              fontSize: "clamp(44px, 6vw, 88px)",
              lineHeight: 1.02,
              letterSpacing: "var(--tracking-display)",
              color: "var(--text-body)",
            }}
          >
            Cultura e tendências
          </h1>
          <p
            style={{
              fontFamily: "var(--font-text)",
              fontSize: "var(--size-body)",
              lineHeight: "var(--leading-body)",
              color: "var(--text-muted)",
              maxWidth: "46ch",
            }}
          >
            Arte, estética, autocuidado e estilo de vida: as matérias da ABANIC sobre o que inspira a marca.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 mt-16">
        {articles.map((article, index) => (
          <ArticleCard key={article.id} article={article} index={index} />
        ))}
      </div>

      {/* Fecho: ponte para a linha, no mesmo padrão das outras páginas */}
      <div className="mt-20 pt-8" style={{ borderTop: "var(--border-hairline) solid var(--border-default)" }}>
        <Link
          to={ROTAS.linha}
          className="inline-flex items-center min-h-[44px] transition-colors hover:text-[var(--abanic-orange)]"
          style={{ fontFamily: "var(--font-text)", fontSize: "var(--size-body)", color: "var(--text-body)" }}
        >
          <span style={{ borderBottom: "var(--border-hairline) solid var(--abanic-orange)" }}>Conhecer a linha RHADYANCE →</span>
        </Link>
      </div>
    </section>
  </div>
);

export default Materias;
