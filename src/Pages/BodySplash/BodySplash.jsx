import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./BodySplash.module.css";

const bodySplashes = [
  {
    id: 1,
    name: "Love Spell",
    brand: "Victoria's Secret",
    gender: "Feminino",
    size: "250 ml",
    price: 100,
    oldPrice: null,
    image: "/asadC.png",
    badge: "MAIS VENDIDO",

    description: `O Asad Body Cream, da Ard Al Zaafaran, é um creme hidratante corporal premium inspirado na icônica fragrância Asad. Desenvolvido para proporcionar hidratação intensa e uma experiência sensorial sofisticada, une cuidado diário com a elegância da perfumaria árabe.

Sua fórmula nutritiva hidrata profundamente, deixando a pele macia, sedosa e delicadamente perfumada ao longo do dia. A fragrância marcante combina acordes orientais, amadeirados e especiados, proporcionando uma sensação de luxo, sofisticação e personalidade.

Ideal para ser utilizado sozinho ou em conjunto com o Asad Eau de Parfum, o creme potencializa a fixação da fragrância e prolonga a sensação de frescor, conforto e elegância durante todo o dia.`,

    skinType: "Todos os tipos de pele",

    textureDescription: `O Ard Al Zaafaran Asad Body Cream possui uma textura rica e densa, com consistência ultra premium em estilo pasta, que desliza facilmente sobre a pele e é rapidamente absorvida. Sua fórmula proporciona um toque seco e aveludado, garantindo hidratação intensa sem deixar sensação pegajosa, oleosa ou melada. O resultado é uma pele macia, confortável e delicadamente perfumada ao longo do dia.`,

    ingredients: `O Ard Al Zaafaran Asad Body Cream contém uma base rica em manteiga de karité, óleo de amêndoas e agentes umectantes, combinada à identidade olfativa marcante inspirada no perfume Asad. Sua fórmula ajuda a nutrir, hidratar e manter a maciez natural da pele.`,

    benefits: [
      "Hidratação intensa e prolongada.",
      "Nutre profundamente a pele.",
      "Pele macia, hidratada e com toque aveludado.",
      "Textura cremosa com rápida absorção.",
      "Não deixa sensação oleosa.",
      "Fragrância inspirada no perfume Asad.",
      "Auxilia na maior fixação do perfume quando utilizado em conjunto.",
      "Indicado para todos os tipos de pele.",
      "Qualidade premium da Ard Al Zaafaran.",
    ],
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function ProductCard({ bodysplash }) {
  const saveSelectedBodysplash = () => {
    sessionStorage.setItem(
      "selectedBodysplash",
      JSON.stringify(bodysplash)
    );
  };

  return (
    <Link
      to={`/bodysplash/${bodysplash.id}`}
      state={{ bodysplash }}
      onClick={saveSelectedBodysplash}
      className={styles.cardLink}
    >
      <article className={styles.card}>
        <div className={styles.cardImageArea}>
          {bodysplash.badge && (
            <span className={styles.badge}>{bodysplash.badge}</span>
          )}

          <img
            src={bodysplash.image}
            alt={bodysplash.name}
            className={styles.productImage}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/300x400/111/d7ad3d?text=Produto";
            }}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>
            <span>{bodysplash.brand}</span>
          </div>

          <h3>{bodysplash.name}</h3>
          <p>{bodysplash.type}</p>

          <small>
            {bodysplash.gender} · {bodysplash.size}
          </small>

          <div className={styles.priceRow}>
            <strong>
              {bodysplash.price !== null
                ? formatPrice(bodysplash.price)
                : "Consulte"}
            </strong>

            {bodysplash.oldPrice && (
              <del>{formatPrice(bodysplash.oldPrice)}</del>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function BodySplash() {
  const [sort, setSort] = useState("relevance");

  const filteredBodysplashes = useMemo(() => {
    const result = [...bodySplashes];

    if (sort === "price-asc") {
      result.sort(
        (a, b) =>
          (a.price ?? Number.MAX_VALUE) -
          (b.price ?? Number.MAX_VALUE)
      );
    }

    if (sort === "price-desc") {
      result.sort(
        (a, b) => (b.price ?? -1) - (a.price ?? -1)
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
  }, [sort]);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              VICTOTIA'S SECRET
            </span>

            <h1>
              Body <em>Splashes</em>
            </h1>

            <p>
              Névoas perfumadas originais — leveza, frescor e sedução em cada borrifada
            </p>
          </div>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className="container">
          <section className={styles.results}>
            <div className={styles.resultsTop}>
              <div>
                <h2>Seleção de produtos</h2>

                <span className={styles.resultCount}>
                  {filteredBodysplashes.length} produto
                  {filteredBodysplashes.length !== 1 ? "s" : ""}
                </span>
              </div>

              <select
                className={styles.sortSelect}
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
              >
                <option value="relevance">RELEVÂNCIA</option>
                <option value="price-asc">MENOR PREÇO</option>
                <option value="price-desc">MAIOR PREÇO</option>
                <option value="name-asc">A → Z</option>
                <option value="name-desc">Z → A</option>
              </select>
            </div>

            <div className={styles.grid}>
              {filteredBodysplashes.map((bodysplash) => (
                <ProductCard
                  key={bodysplash.id}
                  bodysplash={bodysplash}
                />
              ))}
            </div>

            {filteredBodysplashes.length === 0 && (
              <div className={styles.empty}>
                Nenhum produto encontrado.
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}