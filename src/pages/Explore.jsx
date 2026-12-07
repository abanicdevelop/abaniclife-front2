import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionLabel } from "../components/design-system/SectionLabel";
import HomeVitrine from "../components/home/HomeVitrine";
import { productsData } from "../data/productsData";
import { ativosSaibaMais } from "../data/ativosSaibaMais";
import { passos } from "../data/rotina";
import HeroAtivos from "../assets/products/principios-ativos.webp";
import rhodophytas from "../assets/explore/rhodophytas.webp";
import bellis from "../assets/explore/belis.webp";
import evodia from "../assets/explore/evodia.webp";
import cystoseira from "../assets/explore/cystoseira.webp";
import { DURACAO } from "../utils/motion";
import { rotaProduto } from "../data/rotas";

const sectionsData = [
  {
    id: "rhodophytas",
    title: "Rhodophytas - Algas vermelhas",
    nome: "Algas Vermelhas",
    chave: "Algas Vermelhas",
    cientifico: "Rhodophyta",
    origem: "Mar Báltico · Baía de Kassari, Estônia",
    beneficio: "Hidratação e defesa antioxidante",
    image: rhodophytas,
    alt: "Pôr do sol sobre águas calmas e pedras arredondadas no Mar Báltico",
    items: [
      {
        id: "rhodophytas1",
        title: "Origem e composição",
        text: [
          `<p>O ativo central da linha <b>RHADYANCE</b> é obtido de algas vermelhas, do filo Rhodophyta, cuja principal origem são as águas geladas do Mar Báltico, na Baía de Kassari, na Estônia. A baía faz parte da rede europeia de áreas protegidas NATURA 2000 e da reserva da biosfera do arquipélago oeste da Estônia.</p>
          <p>A colheita segue o mesmo método tradicional desde 1966, com cotas definidas e controladas pelo Instituto Marinho local, o que preserva o equilíbrio da baía ano após ano.</p>
          <p>Essas algas são ricas em carragenana, um polissacarídeo sulfatado, ou seja, uma molécula com grupos sulfato em sua estrutura (Nécas e Bartosikova, 2013).</p>
          <p>Depois de colhidas, as algas passam por extração em água quente. Em seguida, a carragenana é quebrada de forma controlada em moléculas menores, por um processo patenteado, e depois purificada e padronizada. O resultado é um extrato solúvel em água, rico em glicanos sulfatados.</p>
          <p>A literatura científica associa às carragenanas, estrutura da qual derivam esses glicanos, propriedades hidratantes e antioxidantes.</p>`,
        ],
      },
      {
        id: "rhodophytas2",
        title: "Hidratação que começa na estrutura molecular",
        text: [
          `<p>Os <b>glicanos sulfatados</b> têm, em sua estrutura, grupos hidroxila e sulfato que atraem e retêm moléculas de água, o que favorece a hidratação da superfície da pele (Muthukumar et al., 2021).</p>
          <p>Em estudo <em>in vivo</em>, a aplicação do ativo aumentou de forma significativa a hidratação da pele logo após a aplicação, segundo medição instrumental e avaliação clínica. Após 14 dias de uso, a avaliação clínica mostrou a pele mais lisa, macia e com aspecto mais preenchido.</p>`,
        ],
      },
      {
        id: "rhodophytas3",
        title: "Defesa antioxidante",
        text: [
          `<p>As carragenanas, estrutura da qual derivam os glicanos sulfatados, são reconhecidas na literatura científica pela atividade antioxidante e pela capacidade de neutralizar radicais livres (Pangestuti et al., 2018).</p>
          <p>Estudos com carragenanas descrevem dois mecanismos. Elas neutralizam os radicais hidroxila e superóxido, moléculas reativas que oxidam lipídios, proteínas e o DNA das células. E elas reforçam a atividade da superóxido dismutase (SOD), principal enzima antioxidante produzida pelas próprias células da pele (Berthon et al., 2017; Sokolova et al., 2011).</p>`,
        ],
      },
      {
        id: "rhodophytas4",
        title: "O que os estudos mostram",
        text: [
          `<p><em>Os resultados a seguir foram obtidos em testes ao ingrediente.</em></p>
          <p><b>1. Estímulo à energia celular</b><br>As mitocôndrias produzem a energia de que as células precisam para manter a pele funcionando bem. Em células da pele humana, o ativo estimulou a atividade das mitocôndrias, medida pela produção de ATP, a molécula de energia da célula.</p>
          <p><b>2. Estímulo à síntese de ácido hialurônico</b><br>O ácido hialurônico está presente naturalmente na pele e funciona como sua reserva de água. Em fragmentos de pele humana mantidos em laboratório, o ativo aumentou a síntese de ácido hialurônico.</p>
          <p><b>3. Reforço da barreira cutânea</b><br>A barreira da pele depende de proteínas que mantêm as células da superfície unidas e organizam a camada mais externa, limitando a perda de água. Em pele reconstituída em laboratório, o ativo aumentou a expressão de nove dessas proteínas. Entre elas estão as que unem as células, como a catenina alfa-1 e a desmogleína 1, e as que estruturam a camada mais externa da pele, como a loricrina e a calmodulina-like 5.</p>
          <p><b>4. Integridade da pele</b><br>A integrina alfa-2 (ITGA2) é um receptor de colágeno e laminina que ajuda a manter as camadas da pele unidas. O fator de crescimento epidérmico (EGF) participa da manutenção das células da superfície. Em pele reconstituída em laboratório, o ativo aumentou a expressão desses dois marcadores, ligados à integridade da pele.</p>`,
        ],
      },
      {
        id: "rhodophytas_referencias",
        title: "Referências",
        text: [
          `<p>BERTHON, J. Y. <em>et al.</em> Marine algae as attractive source to skin care. <em>Free Radical Research</em>, v. 51, n. 6, p. 555–567, 2017.</p>
    <p>MUTHUKUMAR, J.; CHIDAMBARAM, R.; SUKUMARAN, S. Sulfated polysaccharides and its commercial applications in food industries — a review. <em>Journal of Food Science and Technology</em>, v. 58, n. 7, p. 2453–2466, 2021.</p>
    <p>NÉCAS, J.; BARTOSIKOVA, L. Carrageenan: a review. <em>Veterinarni Medicina</em>, v. 58, n. 4, p. 187–205, 2013.</p>
    <p>PANGESTUTI, R. <em>et al.</em> Photoprotective substances derived from marine algae. <em>Marine Drugs</em>, v. 16, n. 11, p. 399, 2018.</p>
    <p>SOKOLOVA, E. V. <em>et al.</em> In vitro and ex vivo studies of antioxidant activity of carrageenans, sulfated polysaccharides from red algae. <em>Bulletin of Experimental Biology and Medicine</em>, v. 150, n. 4, p. 426–428, 2011.</p>
    <p><em>Estudos conduzidos pelo fabricante do ativo (Codif Technologie Naturelle): dados não publicados, disponíveis mediante solicitação.</em></p>`,
        ],
      },
    ],
  },
  {
    id: "cystoseira",
    title: "Cystoseira tamariscifolia - Alga arco-íris",
    nome: "Alga Arco-Íris",
    chave: "Alga Arco-Íris",
    cientifico: "Cystoseira tamariscifolia",
    origem: "Bretanha, França · Ilha de Maudez e Ponta de Penn Lann",
    beneficio: "Uniformiza o tom e reduz manchas",
    image: cystoseira,
    alt: "Passagem de pedras e algas que se abre no mar na maré baixa, até uma pequena ilha",
    items: [
      {
        id: "cystoseira1",
        title: "Origem e composição",
        text: [
          `<p>Na costa atlântica da Bretanha francesa, entre a Ilha de Maudez e a Ponta de Penn Lann, uma passagem se abre entre as rochas na maré baixa. Ali fica uma área de colheita de algas única, com ecossistemas próprios, onde vive a <em>Cystoseira tamariscifolia</em>, a alga arco-íris.</p>
          <p>O nome tem origem na própria alga: quando submersa, ela se torna iridescente e muda de cor, do verde ao violeta, passando pelo azul. Essa propriedade é uma adaptação à luz, que varia com as marés e a profundidade da água. Pequenas esferas de lipídios, organizadas como cristais fotônicos dentro de suas células, difundem a luz para garantir a fotossíntese mesmo nas condições mais difíceis (Lopez-Garcia et al., 2018).</p>
          <p>A colheita é 100% manual. Apenas os brotos do ano são cortados, à faca, para favorecer a regeneração natural da alga e reduzir o desperdício. A área de colheita é aprovada pela Ecocert/COSMOS, e a alga tem grau orgânico.</p>
          <p>Do extrato da alga, obtido por um processo enzimático patenteado, resulta um concentrado celular com ação clareadora.</p>`,
        ],
      },
      {
        id: "cystoseira2",
        title: "Entendendo a origem das manchas na pele",
        text: [
          `<p>Quando a pele é exposta à radiação UV, os queratinócitos, células que compõem a camada mais externa da epiderme, ativam o gene POMC (pró-opiomelanocortina). Esse gene dá origem a uma cascata que produz o hormônio α-MSH. Ao se encaixar no receptor MC1R dos melanócitos, o α-MSH aciona a produção de melanina, a resposta de defesa da pele ao sol (Schauer et al., 1994; García-Borrón et al., 2014).</p>
          <p>Quando esse sinal é ativado de forma contínua, o resultado são manchas e pigmentação irregular e acumulada.</p>
          <p>O que torna este extrato cientificamente relevante é atuar em seis pontos distintos dessa cascata ao mesmo tempo: do sinal que inicia a pigmentação até a degradação do pigmento que já chegou à superfície da pele.</p>`,
        ],
      },
      {
        id: "cystoseira3",
        title: "O que os estudos mostram",
        text: [
          `<p><em>Os resultados a seguir foram obtidos em testes ao ingrediente.</em></p>
          <p><b>1. Interrompe o sinal que ativa a produção de manchas</b><br>Antes que o melanócito receba qualquer instrução, o extrato reduz, nos queratinócitos, a expressão do gene POMC, precursor do α-MSH. Com menos α-MSH disponível, a produção de melanina é menos ativada. E mesmo que o α-MSH seja produzido, o extrato estimula a ASP, uma proteína que compete pelo mesmo receptor nos melanócitos e impede que o α-MSH se encaixe e acione a produção de pigmento.</p>
          <p><b>2. Bloqueia a produção e a maturação da melanina</b><br>Dentro do melanócito, o extrato atua em duas etapas. Reduz a expressão da PMEL17, proteína responsável pela maturação dos melanossomos, as estruturas que produzem e carregam o pigmento: sem maturar, eles não sintetizam melanina. E estimula o gene DKK1, que freia a tirosinase, a enzima central da produção de melanina.</p>
          <p><b>3. Controla o pigmento que chega à superfície</b><br>Mesmo que o pigmento seja produzido, o extrato reduz a SCTE, enzima da camada mais externa da pele que facilita a absorção dos melanossomos pelos queratinócitos. Assim, desacelera a transferência do pigmento para as células da superfície.</p>
          <p><b>4. Degrada o pigmento já formado</b><br>As catepsinas são enzimas que participam da degradação dos melanossomos na epiderme (Homma et al., 2018; Kim et al., 2021). A exposição aos raios UV reduz a catepsina L2. O extrato estimula sua expressão, ajudando a pele a degradar o pigmento já existente. Com isso, o extrato completa sua atuação nos seis pontos da cascata de pigmentação.</p>`,
        ],
      },
      {
        id: "cystoseira4",
        title: "Proteção contra a luz azul",
        text: [
          `<p>A luz azul emitida por telas e dispositivos eletrônicos induz estresse oxidativo e danos ao DNA das células da pele (Chamayou-Robert et al., 2022). Em células da pele expostas à luz azul, o extrato preservou a viabilidade celular.</p>`,
        ],
      },
      {
        id: "cystoseira_referencias",
        title: "Referências",
        text: [
          `<p>CHAMAYOU-ROBERT, C. <em>et al.</em> Blue light induces DNA damage in normal human skin keratinocytes. <em>Photodermatology, Photoimmunology &amp; Photomedicine</em>, v. 38, n. 1, p. 69–75, 2022.</p>
    <p>GARCÍA-BORRÓN, J. C. <em>et al.</em> MC1R, the cAMP pathway, and the response to solar UV: extending the horizon beyond pigmentation. <em>Pigment Cell &amp; Melanoma Research</em>, v. 27, n. 5, p. 699–720, 2014.</p>
    <p>HOMMA, T. <em>et al.</em> Melanosome degradation in epidermal keratinocytes related to lysosomal protease cathepsin V. <em>Biochemical and Biophysical Research Communications</em>, v. 500, n. 2, p. 339–343, 2018.</p>
    <p>KIM, J. Y. <em>et al.</em> Cathepsin L, a target of hypoxia-inducible factor-1-α, is involved in melanosome degradation in melanocytes. <em>International Journal of Molecular Sciences</em>, v. 22, n. 16, p. 8596, 2021.</p>
    <p>LOPEZ-GARCIA, M. <em>et al.</em> Light-induced dynamic structural color by intracellular 3D photonic crystals in brown algae. <em>Science Advances</em>, v. 4, n. 4, eaan8917, 2018. DOI: 10.1126/sciadv.aan8917.</p>
    <p>SCHAUER, E. <em>et al.</em> Proopiomelanocortin-derived peptides are synthesized and released by human keratinocytes. <em>Journal of Clinical Investigation</em>, v. 93, n. 5, p. 2258–2262, 1994.</p>
    <p><em>Estudos conduzidos pelo fabricante do ativo (Codif Technologie Naturelle): dados não publicados, disponíveis mediante solicitação.</em></p>`,
        ],
      },
    ],
  },
  {
    id: "bellis",
    title: "Bellis perennis – Margarida",
    nome: "Flor de Margarida",
    chave: "Flor de Margarida",
    cientifico: "Bellis perennis",
    origem: "Europa · Cultivo orgânico certificado",
    beneficio: "Uniformiza o tom e reduz manchas",
    image: bellis,
    items: [
      {
        id: "bellis1",
        title: "Origem e composição",
        text: [
          `<p>A <em>Bellis perennis</em>, da família Asteraceae, é uma planta usada há séculos na medicina tradicional europeia. Suas flores são ricas em compostos fenólicos, como flavonoides e ácidos fenólicos, além de saponinas triterpênicas (Siatka &amp; Kašparová, 2010; Albien &amp; Stark, 2023).</p>
          <p>As flores vêm de cultivo orgânico, e o ativo tem as certificações ECOCERT Greenlife, NATRUE e COSMOS.</p>`,
        ],
      },
      {
        id: "bellis2",
        title: "Entendendo a origem das manchas na pele",
        text: [
          `<p>A melanina é o pigmento natural da pele. Ela é produzida pelos melanócitos, células que ficam na camada mais profunda da epiderme e têm uma função essencial: proteger o DNA das células contra a radiação ultravioleta.</p>
          <p>Cada melanócito age como um pequeno distribuidor. Ele produz o pigmento, guarda-o em estruturas chamadas melanossomos e as entrega às células vizinhas, os queratinócitos. À medida que se renovam e sobem em direção à superfície, os queratinócitos levam esse pigmento consigo, e é ele que vemos como a cor da pele.</p>
          <p>Quando a exposição solar acumulada ou as variações hormonais desregulam esse processo, surgem as manchas e a pigmentação irregular (Hearing, 2011).</p>
          <p>No centro de tudo está a tirosinase, a enzima-chave da pigmentação. Sem ela, a melanina não é produzida (Chang, 2009).</p>
          <p>O que torna este extrato cientificamente relevante é atuar em cinco pontos dessa cadeia ao mesmo tempo, algo incomum entre ativos clareadores de origem natural.</p>`,
        ],
      },
      {
        id: "bellis3",
        title: "O que os estudos mostram",
        text: [
          `<p><em>Os resultados a seguir foram obtidos em testes ao ingrediente.</em></p>
          <p><b>1. Bloqueio do sinal que ativa a produção de manchas</b><br>Quando a pele é exposta à radiação UV, os queratinócitos liberam um mensageiro chamado endotelina-1 (ET-1), que instrui os melanócitos a produzir mais pigmento. Quando esse sinal fica ativo de forma contínua, as manchas se tornam duradouras (Imokawa et al., 1992; Tada et al., 1998). O extrato reduziu a produção desse mensageiro nos queratinócitos, interrompendo o sinal antes que ele chegue aos melanócitos.</p>
          <p><b>2. Bloqueio do hormônio que acelera a pigmentação</b><br>O hormônio α-MSH age como uma chave: ao se encaixar no receptor MC1R do melanócito, aciona uma produção maior de melanina (García-Borrón et al., 2014). O extrato reduziu a capacidade desse hormônio de se encaixar no receptor.</p>
          <p><b>3. Redução da tirosinase</b><br>Dentro do melanócito, o extrato atua em dois pontos: reduz a produção da tirosinase e reduz a sua atividade. Com menos tirosinase ativa, a síntese de melanina não avança, e o extrato diminuiu a quantidade de melanina produzida pelos melanócitos.</p>
          <p><b>4. Menos pigmento na superfície da pele</b><br>Mesmo produzida, a melanina só altera a aparência da pele se for transferida do melanócito para os queratinócitos (Seiberg et al., 2000; Scott et al., 2001). O extrato reduziu essa transferência, diminuindo a quantidade de pigmento que chega à superfície.</p>
          <p>O extrato também foi avaliado quanto ao seu potencial de ação sobre manchas decorrentes da exposição solar acumulada, com avaliação instrumental da pigmentação.</p>`,
        ],
      },
      {
        id: "bellis_referencias",
        title: "Referências",
        text: [
          `<p>ALBIEN, A.-L.; STARK, T. D. (Bio)active compounds in daisy flower (<em>Bellis perennis</em>). <em>Molecules</em>, v. 28, n. 23, 7716, 2023.</p>
    <p>CHANG, T. S. An updated review of tyrosinase inhibitors. <em>International Journal of Molecular Sciences</em>, v. 10, n. 6, p. 2440–2475, 2009.</p>
    <p>GARCÍA-BORRÓN, J. C. <em>et al.</em> MC1R, the cAMP pathway, and the response to solar UV: extending the horizon beyond pigmentation. <em>Pigment Cell &amp; Melanoma Research</em>, v. 27, n. 5, p. 699–720, 2014.</p>
    <p>HEARING, V. J. Determination of melanin synthetic pathways. <em>Journal of Investigative Dermatology</em>, v. 131, p. E8–E11, 2011.</p>
    <p>IMOKAWA, G. <em>et al.</em> Endothelins secreted from human keratinocytes are intrinsic mitogens for human melanocytes. <em>Journal of Biological Chemistry</em>, v. 267, n. 34, p. 24675–24680, 1992.</p>
    <p>SCOTT, G. <em>et al.</em> Keratinocyte-melanocyte interactions during melanosome transfer. <em>Journal of Investigative Dermatology</em>, v. 117, n. 5, p. 1109–1115, 2001.</p>
    <p>SEIBERG, M. <em>et al.</em> Inhibition of melanosome transfer results in skin lightening. <em>Journal of Investigative Dermatology</em>, v. 115, n. 2, p. 162–167, 2000.</p>
    <p>SIATKA, T.; KAŠPAROVÁ, M. Seasonal variation in total phenolic and flavonoid contents and DPPH scavenging activity of <em>Bellis perennis</em> L. flowers. <em>Molecules</em>, v. 15, n. 12, p. 9450–9461, 2010.</p>
    <p>TADA, A. <em>et al.</em> Endothelin-1 is a paracrine growth factor that modulates melanogenesis of human melanocytes. <em>Cell Growth &amp; Differentiation</em>, v. 9, n. 7, p. 575–584, 1998.</p>
    <p><em>Estudos conduzidos pelo fabricante do ativo (CLR): dados não publicados, disponíveis mediante solicitação.</em></p>`,
        ],
      },
    ],
  },
  {
    id: "evodea",
    title: "Evodia rutaecarpa — Rutaceae",
    nome: "Evódia",
    chave: "Evódia Rutaecarpa",
    cientifico: "Evodia rutaecarpa",
    origem: "Província de Jiangxi, China",
    beneficio: "Radiância e microcirculação",
    image: evodia,
    alt: "Amanhecer sobre montanhas com neblina, plantações em terraço e uma vila em Jiangxi",
    items: [
      {
        id: "evodea1",
        title: "Origem e composição",
        text: [
          `<p>A <em>Evodia rutaecarpa</em>, conhecida na tradição chinesa como Wu-Zhu-Yu, pertence à família Rutaceae, a mesma dos cítricos. É um arbusto que pode chegar a dez metros de altura e cresce em seu habitat natural na província de Jiangxi, no sul da China. É cultivada por produtores locais em agricultura integrada, sem pesticidas e sem modificação genética.</p>
          <p>Seus frutos concentram flavonoides com atividade antioxidante, ácidos graxos e dois alcaloides de grande interesse para a pele, a rutaecarpina e a evodiamina. São moléculas que a planta produz como mecanismo de defesa.</p>
          <p>O extrato usado na linha <b>RHADYANCE</b> é obtido dos frutos por um processo de extração específico e padronizado, com teor garantido de rutaecarpina e evodiamina.</p>`,
        ],
      },
      {
        id: "evodea2",
        title: "Entendendo a perda de luminosidade da pele",
        text: [
          `<p>A microcirculação é a rede de pequenos vasos que percorre a pele. Por ela chegam os nutrientes e o oxigênio que sustentam o metabolismo das células e influenciam a cor, a textura e a luminosidade percebida da pele (Braverman e Fonferko, 1982; Li et al., 2006).</p>
          <p>Com o tempo, essa rede perde densidade e capacidade de resposta. A vasodilatação que depende do óxido nítrico também diminui (Holowatz et al., 2010). A poluição urbana soma a esse desgaste o estresse oxidativo, que deixa a pele opaca (Araviiskaia et al., 2019).</p>`,
        ],
      },
      {
        id: "evodea3",
        title: "Mais oxigênio e nutrientes para a pele",
        text: [
          `<p>O óxido nítrico tem papel central na microcirculação: é ele que sinaliza aos pequenos vasos que devem se dilatar (Holowatz et al., 2010).</p>
          <p>A rutaecarpina estimula a produção de óxido nítrico nas células que revestem os vasos, por meio da ativação da enzima eNOS (óxido nítrico sintase endotelial) (Lee et al., 2021). Os vasos se dilatam, o fluxo sanguíneo aumenta e mais oxigênio e nutrientes chegam às células. A pele recebe o que precisa para funcionar bem, e isso se reflete em viço e luminosidade.</p>`,
        ],
      },
      {
        id: "evodea4",
        title: "O que os estudos mostram",
        text: [
          `<p><em>Os resultados a seguir foram obtidos em testes ao ingrediente.</em></p>
          <p><b>1. Estímulo ao óxido nítrico</b><br>Em células dos vasos da pele humana, o extrato aumentou a liberação de óxido nítrico.</p>
          <p><b>2. Dilatação dos pequenos vasos</b><br>Em fragmentos de pele humana mantidos em laboratório, a aplicação do extrato em gel provocou a dilatação dos vasos da pele, por meio do óxido nítrico. O teste também mostrou que, na formulação, o ativo chega aos vasos.</p>
          <p><b>3. Mais fluxo sanguíneo</b><br>Em voluntárias que aplicaram o extrato em metade do rosto por 28 dias, a imagem por Doppler a laser mostrou aumento do fluxo sanguíneo na pele, em comparação com o placebo.</p>
          <p><b>4. Pele mais radiante</b><br>Em estudo duplo-cego com voluntárias de tez opaca, comparado ao placebo, a avaliação instrumental mostrou melhora da cor, do brilho e da luminosidade da pele após 28 dias. Na avaliação dermatológica, melhoraram todos os critérios ligados a uma pele radiante, incluindo radiância, luminosidade e textura. Na autoavaliação, as voluntárias perceberam a pele menos opaca, mais radiante e com brilho saudável.</p>`,
        ],
      },
      {
        id: "evodea_referencias",
        title: "Referências",
        text: [
          `<p>ARAVIISKAIA, E. <em>et al.</em> The impact of airborne pollution on skin. <em>Journal of the European Academy of Dermatology and Venereology</em>, v. 33, n. 8, p. 1496–1505, 2019.</p>
    <p>BRAVERMAN, I. M.; FONFERKO, E. Studies in cutaneous aging: II. The microvasculature. <em>Journal of Investigative Dermatology</em>, v. 78, n. 5, p. 444–448, 1982.</p>
    <p>HOLOWATZ, L. A.; THOMPSON-TORGERSON, C.; KENNEY, W. L. Aging and the control of human skin blood flow. <em>Frontiers in Bioscience</em>, v. 15, p. 718–739, 2010.</p>
    <p>LEE, G. H. <em>et al.</em> Rutaecarpine increases nitric oxide synthesis via eNOS phosphorylation by TRPV1-dependent CaMKII and CaMKKβ/AMPK signaling pathway in human endothelial cells. <em>International Journal of Molecular Sciences</em>, v. 22, n. 17, p. 9407, 2021.</p>
    <p>LI, L. <em>et al.</em> Age-related changes of the cutaneous microcirculation in vivo. <em>Gerontology</em>, v. 52, n. 3, p. 142–153, 2006.</p>
    <p><em>Estudos conduzidos pelo fabricante do ativo (Gattefossé): dados não publicados, disponíveis mediante solicitação.</em></p>`,
        ],
      },
    ],
  },
];

// Produtos em que cada ativo aparece, a partir dos dados dos produtos
const produtosCom = (chave) =>
  productsData.filter((p) => p.ativosCarousel?.some((a) => a.nome === chave));

// Corpo do texto aprofundado: é a leitura de quem mais se interessou, então tamanho e cor de corpo
// (antes 14px em cinza). As referências bibliográficas ficam um degrau menores.
const textoCorrido = {
  fontFamily: "var(--font-text)",
  fontSize: "var(--size-body)",
  lineHeight: "var(--leading-loose)",
  color: "var(--text-body)",
  maxWidth: "68ch",
};
const textoReferencias = { ...textoCorrido, fontSize: "var(--size-body-sm)", lineHeight: "var(--leading-body)" };

/** Bloco recolhível com linha fina e +/− à direita (mesmo padrão das páginas de produto). */
const Secao = ({ titulo, aberto, onToggle, children }) => (
  <div style={{ borderTop: "var(--border-hairline) solid var(--border-default)" }}>
    <h3 style={{ margin: 0 }}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={aberto}
      className="w-full flex items-center justify-between gap-4 py-4 text-left"
      style={{
        fontFamily: "var(--font-text)",
        fontWeight: "var(--weight-medium)",
        fontSize: "var(--size-body)", // título no tamanho do corpo (14px ficava menor que o texto de dentro)
        color: "var(--text-body)",
        cursor: "pointer",
      }}
    >
      <span>{titulo}</span>
      <span aria-hidden="true" style={{ fontSize: "var(--size-heading-3)", color: "var(--text-body)" }}>
        {aberto ? "−" : "+"}
      </span>
    </button>
    </h3>
    {aberto && (
      <div className="pb-6 space-y-3 [&_p+p]:mt-3" style={titulo === "Referências" ? textoReferencias : textoCorrido}>
        {children}
      </div>
    )}
  </div>
);

const Explore = () => {
  const [abertos, setAbertos] = useState({});

  // Link direto para um ativo (ex.: /ativos#rhodophytas, vindo da Escolha inteligente): toda página
  // nova começa do topo, então descemos até o capítulo depois de montar
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 50);
    return () => clearTimeout(t);
  }, []);
  const alternar = (id) => setAbertos((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{ backgroundColor: "var(--abanic-cream)" }}>
      {/* Abertura */}
      <section className="page-container pt-32 md:pt-40 pb-20">
        <SectionLabel meta="Linha RHADYANCE">Ativos e benefícios</SectionLabel>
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
            A ciência dos ativos
          </h1>
          <p style={{ ...textoCorrido, fontSize: "var(--size-body)", maxWidth: "46ch" }}>
            A linha RHADYANCE foi desenvolvida com ativos naturais, selecionados pelo que a ciência
            mostra sobre eles. Conheça a origem de cada um e o que os estudos dizem.
          </p>
        </div>
        <motion.div
          className="w-full overflow-hidden mt-12 aspect-[16/9] max-h-[40vh]"
          style={{ background: "var(--neutral-0)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: DURACAO } }}
        >
          <img
            src={HeroAtivos}
            alt="Alga vermelha, flor de margarida e flor laranja sobre fundo claro"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Índice: atalho para cada ativo (a página passa de 9.000px no celular) */}
      <nav id="indice-ativos" aria-label="Ativos nesta página" className="page-container pb-16 scroll-mt-20">
        <SectionLabel meta={`${sectionsData.length} ativos`}>Nesta página</SectionLabel>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-6" style={{ borderTop: "var(--border-hairline) solid var(--border-default)" }}>
          {sectionsData.map((ativo, i) => (
            <li key={ativo.id} style={{ borderBottom: "var(--border-hairline) solid var(--border-default)" }}>
              <a href={`#${ativo.id}`} className="group flex items-baseline gap-4 py-5 sm:pr-6 min-h-[44px]">
                <span style={{ fontFamily: "var(--font-text)", fontSize: "var(--size-micro)", letterSpacing: "var(--tracking-label)", color: "var(--text-muted)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className="block transition-colors group-hover:text-[var(--abanic-orange)]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-light)", fontSize: "var(--size-heading-2)", color: "var(--text-body)" }}
                  >
                    {ativosSaibaMais[ativo.chave]?.titulo?.replace(/^Extrato de /, "") ?? ativo.nome}
                  </span>
                  <em style={{ fontFamily: "var(--font-text)", fontSize: "var(--size-body-sm)", color: "var(--text-muted)" }}>{ativo.cientifico}</em>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Um capítulo por ativo */}
      {sectionsData.map((ativo, i) => {
        const resumo = ativosSaibaMais[ativo.chave];
        const produtos = produtosCom(ativo.chave);
        const secoes = [
          ...(ativo.origemTexto ? [{ id: `${ativo.id}_origem`, title: "Origem e composição", text: ativo.origemTexto }] : []),
          ...ativo.items,
        ];
        return (
          <section
            key={ativo.id}
            id={ativo.id}
            className="scroll-mt-20"
            style={{ borderTop: "var(--border-hairline) solid var(--border-default)" }}
          >
            <div className="page-container py-20 flex flex-col md:flex-row md:items-start gap-10 md:gap-16">
              {/* Foto da origem: fica parada no desktop enquanto o texto rola */}
              <figure className="w-full md:w-5/12 md:sticky md:top-28">
                <div className="w-full overflow-hidden aspect-[4/3] md:aspect-[4/5]">
                  <img src={ativo.image} alt={ativo.alt ?? `Origem: ${ativo.origem}`} className="w-full h-full object-cover" />
                </div>
                <figcaption
                  style={{
                    marginTop: "var(--space-3)",
                    fontFamily: "var(--font-text)",
                    fontSize: "var(--size-micro)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-label)",
                    color: "var(--text-muted)",
                  }}
                >
                  Origem · {ativo.origem}
                </figcaption>
              </figure>

              <div className="w-full md:w-7/12 md:max-w-[640px]">
                <SectionLabel rule={false}>
                  {`${String(i + 1).padStart(2, "0")} / ${String(sectionsData.length).padStart(2, "0")}`}
                </SectionLabel>
                <h2
                  style={{
                    marginTop: "var(--space-3)",
                    fontFamily: "var(--font-display)",
                    fontWeight: "var(--weight-light)",
                    fontSize: "var(--size-display-3)",
                    lineHeight: "var(--leading-display)",
                    letterSpacing: "var(--tracking-display)",
                    color: "var(--text-body)",
                  }}
                >
                  {resumo?.titulo ?? ativo.nome}
                </h2>
                <p style={{ ...textoCorrido, marginTop: "var(--space-2)", fontStyle: "italic" }}>
                  {ativo.cientifico}
                </p>

                {resumo && (
                  <div className="space-y-4 mt-8">
                    {resumo.paragrafos.map((texto, j) => (
                      <p
                        key={j}
                        style={{ ...textoCorrido, fontSize: "var(--size-body)", color: "var(--text-body)" }}
                        dangerouslySetInnerHTML={{ __html: texto }}
                      />
                    ))}
                  </div>
                )}

                {produtos.length > 0 && (
                  <div className="mt-8">
                    <span
                      style={{
                        fontFamily: "var(--font-text)",
                        fontSize: "var(--size-micro)",
                        textTransform: "uppercase",
                        letterSpacing: "var(--tracking-label-wide)",
                        color: "var(--text-muted)",
                      }}
                    >
                      Presente em
                    </span>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {produtos.map((p) => (
                        <Link
                          key={p.id}
                          to={rotaProduto(p)}
                          className="inline-flex items-center min-h-[44px] transition-colors hover:border-[var(--abanic-orange)] hover:text-[var(--abanic-orange)]"
                          style={{
                            padding: "var(--space-2) var(--space-4)",
                            border: "var(--border-hairline) solid var(--neutral-900)",
                            fontFamily: "var(--font-text)",
                            fontSize: "var(--size-caption)",
                            fontWeight: "var(--weight-medium)",
                            color: "var(--text-body)",
                          }}
                        >
                          {passos[p.id]?.nome ?? p.tituloDetalhe} →
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-10" style={{ borderBottom: "var(--border-hairline) solid var(--border-default)" }}>
                  {secoes.map((item) => (
                    <Secao
                      key={item.id}
                      titulo={item.title}
                      aberto={!!abertos[item.id]}
                      onToggle={() => alternar(item.id)}
                    >
                      {item.text.map((t, k) => (
                        <div key={k} dangerouslySetInnerHTML={{ __html: t }} />
                      ))}
                    </Secao>
                  ))}
                </div>

                {/* Fim do capítulo: volta ao índice ou segue para o próximo ativo (página de ~10.000px
                    no celular; antes a única saída era o botão de voltar ao topo) */}
                <nav aria-label="Navegação entre ativos" className="flex flex-wrap items-center justify-between gap-x-6 mt-6">
                  <a
                    href="#indice-ativos"
                    className="inline-flex items-center min-h-[44px] hover:text-[var(--abanic-orange)] transition-colors"
                    style={{ fontFamily: "var(--font-text)", fontSize: "var(--size-body-sm)", color: "var(--text-body)" }}
                  >
                    ↑ Índice
                  </a>
                  {sectionsData[i + 1] && (
                    <a
                      href={`#${sectionsData[i + 1].id}`}
                      className="inline-flex items-center min-h-[44px] hover:text-[var(--abanic-orange)] transition-colors"
                      style={{ fontFamily: "var(--font-text)", fontSize: "var(--size-body-sm)", color: "var(--text-body)" }}
                    >
                      <span style={{ borderBottom: "var(--border-hairline) solid var(--abanic-orange)" }}>
                        Próximo: {ativosSaibaMais[sectionsData[i + 1].chave]?.titulo?.replace(/^Extrato de /, "") ?? sectionsData[i + 1].nome} →
                      </span>
                    </a>
                  )}
                </nav>
              </div>
            </div>
          </section>
        );
      })}

      {/* Fechamento: da ciência à rotina */}
      <div className="pt-20" style={{ borderTop: "var(--border-hairline) solid var(--border-default)" }}>
        <HomeVitrine />
      </div>
    </div>
  );
};

export default Explore;
