import { useEffect, useMemo, useState } from "react";
import styles from "./Cremes.module.css";
import { Link } from "react-router-dom";

const cremes = [
  {
    id: 1,
    name: "Asad",
    brand: "Ard Al Zaafaran",
    type: "Hidratante",
    gender: "Masculinoo",
    size: "280 g",
    price: 164.17,
    oldPrice: null,
    image: "/asadC.png",
    badge: "MAIS VENDIDO",
    inStock: true,

    description: `O Asad Body Cream, da Ard Al Zaafaran, é um creme hidratante corporal premium inspirado na icônica fragrância Asad. Desenvolvido para proporcionar hidratação intensa e uma experiência sensorial sofisticada, une cuidado diário com a elegância da perfumaria árabe.

Sua fórmula nutritiva hidrata profundamente, deixando a pele macia, sedosa e delicadamente perfumada ao longo do dia. A fragrância marcante combina acordes orientais, amadeirados e especiados, proporcionando uma sensação de luxo, sofisticação e personalidade.

Ideal para ser utilizado sozinho ou em conjunto com o Asad Eau de Parfum, o creme potencializa a fixação da fragrância e prolonga a sensação de frescor, conforto e elegância durante todo o dia.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `O Ard Al Zaafaran Asad Body Cream possui uma textura rica e densa, com consistência ultra premium em estilo pasta, que desliza facilmente sobre a pele e é rapidamente absorvida. Sua fórmula proporciona um toque seco e aveludado, garantindo hidratação intensa sem deixar sensação pegajosa, oleosa ou melada. O resultado é uma pele macia, confortável e delicadamente perfumada ao longo do dia.`,
    

  benefits: [
  "Hidratação intensa e prolongada.",
  "Nutre profundamente a pele.",
  "Pele macia, hidratada e com toque aveludado.",
  "Textura cremosa com rápida absorção.",
  "Não deixa sensação oleosa.",
  "Fragrância inspirada no perfume Asad.",
  "Auxilia na maior fixação do perfume quando utilizado em conjunto.",
  "Indicado para todos os tipos de pele.",
  "Qualidade premium da Ard Al Zaafaran."
]
  },
  {
    id: 2,
    name: "Yara",
    brand: "Ard Al Zaafaran",
    type: "Hidratante",
    gender: "Feminino",
    size: "310 g",
    price: 168,
    oldPrice: null,
    image: "/yaraC.png",
    badge: "MAIS VENDIDO",
    inStock: true,

    description: `O Yara Body Cream é um creme hidratante corporal premium desenvolvido em parceria entre Lattafa Perfumes e Ard Al Zaafaran, duas das marcas mais reconhecidas da perfumaria árabe. Inspirado na icônica fragrância Yara, combina hidratação intensa com uma perfumação sofisticada, proporcionando uma experiência completa de cuidado e beleza.

Sua fórmula nutritiva hidrata profundamente, deixando a pele macia, sedosa e delicadamente perfumada ao longo do dia. A textura cremosa e de rápida absorção oferece conforto imediato, enquanto a fragrância floral, frutada e gourmand envolve a pele com um aroma elegante e feminino.

Ideal para ser utilizado sozinho ou em conjunto com o perfume Yara Eau de Parfum, o creme potencializa a fixação da fragrância e prolonga a sensação de frescor e sofisticação. Uma combinação perfeita entre hidratação, luxo e o charme inconfundível da perfumaria oriental.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `Com textura cremosa e toque aveludado, espalha facilmente sobre a pele e é absorvido rapidamente, sem deixar sensação oleosa. Sua fragrância combina acordes florais, frutados e gourmand, proporcionando um perfume delicado, envolvente e de longa duração.`,
    
   benefits: [
  "Hidratação intensa e prolongada.",
  "Pele macia, nutrida e com toque sedoso.",
  "Fragrância inspirada no perfume Yara.",
  "Auxilia na maior fixação do perfume quando utilizado em conjunto.",
  "Rápida absorção e acabamento não oleoso.",
  "Indicado para todos os tipos de pele.",
  "Desenvolvido em parceria entre Lattafa Perfumes e Ard Al Zaafaran."
],
  },
   {
    id: 3,
    name: "Honey Dream",
    brand: "Stella Dustin",
    type: "Hidratante",
    gender: "Feminino",
    size: "236 ml",
    price: 65.67,
    oldPrice: null,
    image: "/honeydreamC.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O Stella Dustin Honey Dream Body Cream foi desenvolvido para proporcionar hidratação intensa e uma experiência única de cuidado diário. Sua fórmula nutritiva ajuda a manter a pele profundamente hidratada, macia e protegida contra o ressecamento, enquanto sua fragrância gourmand inspirada no mel dourado envolve a pele com um aroma delicado, aconchegante e sofisticado.

Com textura leve e de rápida absorção, espalha facilmente sobre a pele, proporcionando um toque sedoso sem deixar sensação oleosa ou pegajosa. Cada aplicação transforma a rotina de cuidados em um momento de conforto, bem-estar e sofisticação.

Ideal para uso diário, o Honey Dream Body Cream oferece hidratação prolongada e uma fragrância envolvente que permanece delicadamente na pele ao longo do dia.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `O Stella Dustin Honey Dream Body Cream possui uma textura cremosa e aveludada que desliza facilmente sobre a pele e é rapidamente absorvida, proporcionando hidratação profunda com acabamento seco e confortável.

Sua fragrância gourmand combina notas adocicadas inspiradas no mel dourado, criando um aroma delicado, acolhedor e sofisticado que perfuma suavemente a pele durante todo o dia.`,
    

   benefits: [
  "Hidratação intensa e duradoura.",
  "Pele macia, nutrida e com toque sedoso.",
  "Rápida absorção sem sensação oleosa.",
  "Textura leve e confortável para uso diário.",
  "Fragrância gourmand inspirada no mel dourado.",
  "Ajuda a proteger a pele contra o ressecamento.",
  "Embalagem prática de 236 ml.",
  "Indicado para todos os tipos de pele."
],
  },
  {
    id: 4,
    name: "Velvet Dream",
    brand: "Stella Dustin",
    type: "Hidratante",
    gender: "Feminino",
    size: "236 ml",
    price: 65.67,
    oldPrice: null,
    image: "/velvetdreamC.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O Stella Dustin Velvet Dream Body Lotion foi desenvolvido para proporcionar hidratação intensa e uma experiência sensorial sofisticada em cada aplicação. Sua fórmula nutritiva ajuda a manter a pele profundamente hidratada, macia e protegida contra o ressecamento, enquanto sua fragrância elegante combina delicadas notas florais e frutadas que envolvem a pele com suavidade e sofisticação.

Com textura leve e de rápida absorção, espalha facilmente sobre a pele, proporcionando um toque sedoso e confortável, sem deixar sensação oleosa ou pegajosa. Ideal para o uso diário, o Velvet Dream transforma a rotina de cuidados em um momento de bem-estar, deixando a pele hidratada, delicadamente perfumada e com uma agradável sensação de frescor ao longo do dia.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `O Stella Dustin Velvet Dream Body Lotion possui uma textura leve, cremosa e de rápida absorção, que desliza facilmente sobre a pele, proporcionando hidratação profunda com acabamento macio e aveludado.

Sua fragrância combina notas florais delicadas e acordes frutados envolventes, criando um aroma elegante, feminino e sofisticado que permanece suavemente na pele durante todo o dia.`,
    
   benefits: [
  "Hidratação profunda e duradoura.",
  "Pele macia, nutrida e com toque sedoso.",
  "Textura leve com rápida absorção.",
  "Não deixa sensação oleosa ou pegajosa.",
  "Fragrância floral e frutada sofisticada.",
  "Ajuda a proteger a pele contra o ressecamento.",
  "Ideal para uso diário.",
  "Embalagem prática de 236 ml."
]
  },
  {
    id: 5,
    name: "Angel Dream",
    brand: "Stella Dustin",
    type: "Hidratante",
    gender: "Feminino",
    size: "236 ml",
    price: 65.67,
    oldPrice: null,
    image: "/angeldreamC.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O Stella Dustin Angel Dream Body Lotion foi desenvolvido para proporcionar hidratação intensa e uma experiência sensorial envolvente em cada aplicação. Sua fórmula nutritiva ajuda a manter a pele profundamente hidratada, macia e protegida contra o ressecamento, enquanto sua fragrância delicadamente adocicada envolve a pele com uma combinação elegante de notas suaves e sofisticadas.

Com textura leve e de rápida absorção, espalha facilmente sobre a pele, proporcionando um toque sedoso e aveludado sem deixar sensação oleosa ou pegajosa. Inspirado na delicadeza e no encanto de uma aura angelical, o Angel Dream transforma a rotina de cuidados em um momento de conforto, bem-estar e sofisticação.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `O Stella Dustin Angel Dream Body Lotion possui uma textura cremosa, leve e de rápida absorção, que desliza suavemente sobre a pele, proporcionando hidratação profunda com acabamento seco, macio e confortável.

Sua fragrância combina acordes doces e sofisticados, inspirados na delicadeza de sonhos angelicais, criando um aroma elegante, feminino e envolvente que permanece delicadamente na pele durante todo o dia.`,
    
   benefits: [
  "Hidratação intensa e duradoura.",
  "Pele macia, nutrida e com toque aveludado.",
  "Textura cremosa de rápida absorção.",
  "Não deixa sensação oleosa ou pegajosa.",
  "Fragrância doce e sofisticada inspirada em sonhos angelicais.",
  "Ajuda a proteger a pele contra o ressecamento.",
  "Ideal para uso diário.",
  "Embalagem prática de 236 ml."
]
  },
  {
    id: 6,
    name: "Shim Aries",
    brand: "Stella Dustin",
    type: "Hidratante",
    gender: "Feminino",
    size: "236 ml",
    price: 57.46,
    oldPrice: null,
    image: "/shimariesC.png",
    badge: "PROMOÇÂO",
    inStock: true,

    description: `A Stella Dustin Luxury Shimmer Aries Body Lotion foi desenvolvida para proporcionar hidratação intensa, brilho sofisticado e uma experiência sensorial marcante. Inspirada na força, coragem e personalidade do signo de Áries, sua fórmula exclusiva combina cuidados avançados para a pele com uma fragrância envolvente e um acabamento luminoso que valoriza a beleza natural.

Sua textura cremosa e rica desliza suavemente sobre a pele, proporcionando hidratação profunda e duradoura sem deixar sensação pegajosa. Enriquecida com colágeno, ajuda a restaurar a elasticidade e a firmeza da pele, deixando-a macia, sedosa e radiante ao longo do dia.

As delicadas micropartículas iluminadoras criam um elegante efeito Luxury Shimmer, refletindo a luz de forma sofisticada e proporcionando um brilho dourado natural que destaca a pele em qualquer ocasião. Ideal para quem busca unir hidratação, perfumação e um toque de glamour em um único produto.`,

skinType: "Todos os tipos de pele",
    
textureDescription: `A Stella Dustin Luxury Shimmer Aries Body Lotion possui uma textura cremosa, rica e de rápida absorção, que envolve a pele com conforto e hidratação profunda sem deixar resíduos oleosos.

Sua fragrância combina notas frutadas de manga com o toque floral do hibisco, a delicadeza da camomila e acordes adocicados, criando um aroma moderno, elegante e envolvente que permanece suavemente na pele durante todo o dia.`,
    
   benefits: [
  "Hidratação intensa e prolongada.",
  "Enriquecida com colágeno para auxiliar na elasticidade e firmeza da pele.",
  "Micropartículas iluminadoras com efeito Luxury Shimmer.",
  "Pele macia, sedosa e com brilho sofisticado.",
  "Textura cremosa de rápida absorção.",
  "Não deixa sensação oleosa ou pegajosa.",
  "Fragrância frutada e floral elegante com notas de manga, hibisco e camomila.",
  "Ideal para uso diário e ocasiões especiais."
]
  },
   ];


const brandOptions = [
  "Ard Al Zaafaran",
  "Stella Dustin",
];
const typeOptions = [
  "Hidratante",
];
const genderOptions = [
  "Masculino",
  "Feminino",
  "Unissex",
];

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <div className={styles.filterGroup}>
      <div className={styles.filterTitle}>
        <span>{title}</span>
        <span>⌄</span>
      </div>

      <div className={styles.filterOptions}>
        {options.map((option) => (
          <label key={option} className={styles.checkLine}>
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
            />

            <span className={styles.customCheck} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ creme }) {
  const saveSelectedCreme = () => {
    sessionStorage.setItem(
      "selectedCreme",
      JSON.stringify(creme)
    );
  };

  return (
    <Link
      to={`/creme/${creme.id}`}
      state={{ creme }}
      onClick={saveSelectedCreme}
      className={styles.cardLink}
    >
      <article className={styles.card}>
        <div className={styles.cardImageArea}>
          {creme.badge && (
            <span className={styles.badge}>
              {creme.badge}
            </span>
          )}

          <img
            src={creme.image}
            alt={creme.name}
            className={styles.productImage}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/300x400/111/d7ad3d?text=Produto";
            }}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>
            <span>{creme.brand}</span>
          </div>

          <h3>{creme.name}</h3>

          <p>{creme.family}</p>

          <small>
            {creme.type} · {creme.gender} ·{" "}
            {creme.size}
          </small>

          <div className={styles.priceRow}>
            <strong>
              {creme.price !== null
                ? formatPrice(creme.price)
                : "Consulte"}
            </strong>

            {creme.oldPrice && (
              <del>
                {formatPrice(creme.oldPrice)}
              </del>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Cremes() {
  const [brands, setBrands] = useState([]);
  const [type, setType] = useState([]);
  const [gender, setGender] = useState([]);
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);


  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const toggleValue = (setter, value) => {
    setter((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const filteredCremes = useMemo(() => {
    let result = [...cremes];


    if (brands.length > 0) {
      result = result.filter((item) =>
        brands.includes(item.brand)
      );
    }

    if (priceRange === "under-300") {
      result = result.filter(
        (item) => item.price !== null && item.price < 300
      );
    }

    if (priceRange === "300-499") {
      result = result.filter(
        (item) =>
          item.price !== null &&
          item.price >= 300 &&
          item.price <= 499
      );
    }

    if (priceRange === "500-plus") {
      result = result.filter(
        (item) => item.price !== null && item.price >= 500
      );
    }

    if (type.length > 0) {
      result = result.filter((item) =>
    type.includes(item.type)
      );
    }

    if (gender.length > 0) {
      result = result.filter((item) =>
        gender.includes(item.gender)
      );
    }

    if (sort === "price-asc") {
      result.sort(
        (a, b) =>
          (a.price ?? Number.MAX_VALUE) -
          (b.price ?? Number.MAX_VALUE)
      );
    }

    if (sort === "price-desc") {
      result.sort(
        (a, b) =>
          (b.price ?? -1) - (a.price ?? -1)
      );
    }

    if (sort === "name-asc") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name, "pt-BR")
      );
    }

    if (sort === "name-desc") {
      result.sort((a, b) =>
        b.name.localeCompare(a.name, "pt-BR")
      );
    }

    return result;
  }, [
    brands,
    gender,
    type,
    priceRange,
    sort,
  ]);
  

  const clearFilters = () => {
    setBrands([]);
    setType([]);
    setGender([]);
    setPriceRange("all");
    setSort("relevance");
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
            
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
                
              CREMES E CUIDADOS PESSOAIS
            </span>

            <h1>
              Cremes <em>Importados</em>
            </h1>

            <p>
              Produtos selecionados para cuidado, beleza e bem-estar
            </p>
          </div>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className="container">
          <div className={styles.mobileToolbar}>
            <button
              type="button"
              className={styles.filterButton}
              onClick={() => setFiltersOpen(true)}
              aria-label="Abrir filtros"
              aria-expanded={filtersOpen}
            >
              <i className="bi bi-sliders" aria-hidden="true"></i>
              <span>Filtrar</span>
            </button>

            <span className={styles.mobileResultCount}>
              {filteredCremes.length} produto
              {filteredCremes.length !== 1 ? "s" : ""}
            </span>
          </div>

          {filtersOpen && (
            <button
            type="button"
            className={styles.closeFilterButton}
            onClick={() => setFiltersOpen(false)}>
            ✕
            </button>
          )}

          <div className={styles.catalogLayout}>
            <aside
              className={`${styles.sidebar} ${
                filtersOpen ? styles.sidebarOpen : ""
              }`}
            >
              <div className={styles.mobileFilterHeader}>
                <h2>Filtros</h2>

                <button
                  type="button"
                  className={styles.closeFilterButton}
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Fechar filtros"
                >
                  
                </button>
              </div>
              <div className={styles.sidebarHeading}>
                <h2>Filtros</h2>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  LIMPAR
                </button>
              </div>

              <div className={styles.filterGroup}>
                <div className={styles.filterTitle}>
                  <span>FAIXA DE PREÇO</span>
                  <span>⌄</span>
                </div>

                <div className={styles.filterOptions}>
                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "all"}
                      onChange={() => setPriceRange("all")}
                    />
                    <span className={styles.customCheck} />
                    <span>Todos</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "under-300"}
                      onChange={() =>
                        setPriceRange("under-300")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>Até R$ 299</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "300-499"}
                      onChange={() =>
                        setPriceRange("300-499")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>R$ 300 a R$ 499</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "500-plus"}
                      onChange={() =>
                        setPriceRange("500-plus")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>Acima de R$ 500</span>
                  </label>
                </div>
              </div>

              <FilterGroup
                title="MARCA"
                options={brandOptions}
                selected={brands}
                onToggle={(value) =>
                  toggleValue(setBrands, value)
                }
              />
              <FilterGroup
                title="TIPO"
                options={typeOptions}
                selected={type}
                onToggle={(value) =>
                toggleValue(setType, value)
                }
              />
              <FilterGroup
                title="GÊNERO"
                options={genderOptions}
                selected={gender}
                onToggle={(value) =>
                  toggleValue(setGender, value)
                }
              />

              <button
                type="button"
                className={styles.applyFiltersButton}
                onClick={() => setFiltersOpen(false)}
              >
                APLICAR FILTROS
              </button>
            </aside>

            <section className={styles.results}>
              <div className={styles.resultsTop}>
                <h2>Seleção de produtos</h2>

                <select
                  className={styles.sortSelect}
                  value={sort}
                  onChange={(event) =>
                  setSort(event.target.value)
                 }

                >
                  <option value="relevance">
                    RELEVÂNCIA
                  </option>

                  <option value="price-asc">
                    MENOR PREÇO
                  </option>

                  <option value="price-desc">
                    MAIOR PREÇO
                  </option>
                  
                  <option value="name-asc">
                    A → Z
                  </option>

                  <option value="name-desc">
                  Z → A
                  </option>
                </select>
              </div>

              <div className={styles.grid}>
                {filteredCremes.map((creme) => (
                  <ProductCard
                    key={creme.id}
                    creme={creme}
                  />
                ))}
              </div>

              {filteredCremes.length === 0 && (
                <div className={styles.empty}>
                  Nenhum produto encontrado.
                </div>
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}