import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Links com âncora vindos de outra página (ex.: "/#cultura", "/faq#fale-conosco") rolam até a
 * seção depois que a página nova aparece. Ao abrir o endereço direto o navegador já faz isso, mas
 * na troca de página dentro do site a transição volta ao topo e a âncora se perdia.
 */
export const useRolarAteAncora = () => {
  // key muda a cada clique, mesmo repetindo o mesmo endereço (ex.: clicar de novo em "Fale conosco")
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;
    let tentativas = 0;
    let t;
    const procurar = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
      } else if (tentativas++ < 25) {
        t = setTimeout(procurar, 100);
      }
    };
    t = setTimeout(procurar, 100);
    return () => clearTimeout(t);
  }, [hash, key]);
};
