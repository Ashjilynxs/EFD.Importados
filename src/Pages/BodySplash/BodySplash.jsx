import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./BodySplash.module.css";

const bodySplashes = [
  {
  id: 1,
  name: "Bare Vanilla",
  brand: "Victoria's Secret",
  type: "Body Splash",
  gender: "Feminino",
  size: "250 ml",
  price: 100,
  image: "/barevanillaB.png",
  inStock: true,


  profileDescription:
    "Bare Vanilla de Victoria's Secret é um body splash Oriental Baunilha Feminino. Sua fragrância combina a doçura envolvente da baunilha cremosa com um toque quente de cashmere, criando um aroma sofisticado, aconchegante e irresistível. Perfeito para quem busca uma essência delicada, elegante e marcante para o dia a dia, proporcionando uma sensação de conforto e feminilidade a cada borrifada.",

  notes: {
    top: ["Baunilha suave"],
    heart: ["Cashmere"],
  },

  intensity: "Suave · Envolvente",
  intensityLevel: 75,

  longevity: "3-5 horas",
  longevityLevel: 75,

  projection: "Moderada",
  projectionLevel: 50,

  sweetness: "Doce",
  sweetnessLevel: 85,

  occasions: [
    "Uso diário",
    "Encontros",
  ],
  season: [
    "Outono",
    "Inverno",
  ],
  howToUse:
  "Aplique o Body Splash diretamente sobre a pele limpa, concentrando a borrifada nos pulsos, pescoço e colo. Para uma experiência ainda mais marcante, utilize após o banho ou combinado com um hidratante da mesma fragrância. Reaplique durante o dia para manter a pele delicadamente perfumada e com sensação de frescor."
},
{
  id: 2,
  name: "Love Spell",
  brand: "Victoria's Secret",
  type: "Body Splash",
  gender: "Feminino",
  size: "250 ml",
  price: 100,
  image: "/lovespellB.png",
  inStock: true,


  profileDescription:
    "Bare Vanilla de Victoria's Secret é um body splash Oriental Baunilha Feminino. Sua fragrância combina a doçura envolvente da baunilha cremosa com um toque quente de cashmere, criando um aroma sofisticado, aconchegante e irresistível. Perfeito para quem busca uma essência delicada, elegante e marcante para o dia a dia, proporcionando uma sensação de conforto e feminilidade a cada borrifada.",

  notes: {
  top: ["Pêssego"],
  heart: ["Flor de Cerejeira"],
},

intensity: "Suave · Romântico",
intensityLevel: 70,

longevity: "3-5 horas",
longevityLevel: 70,

projection: "Moderada",
projectionLevel: 60,

sweetness: "Frutado Doce",
sweetnessLevel: 75,

occasions: [
  "Uso diário",
  "Passeios",
  "Encontros",
  "Dias quentes",
],

season: [
  "Primavera",
  "Verão",
],

  howToUse:
  "Aplique o Body Splash diretamente sobre a pele limpa, concentrando a borrifada nos pulsos, pescoço e colo. Para uma experiência ainda mais marcante, utilize após o banho ou combinado com um hidratante da mesma fragrância. Reaplique durante o dia para manter a pele delicadamente perfumada e com sensação de frescor."
},
{
  id: 3,
  name: "Midnight Bloom",
  brand: "Victoria's Secret",
  type: "Body Splash",
  gender: "Feminino",
  size: "250 ml",
  price: 100,
  image: "/midnightbloomB.png",
  inStock: true,


  profileDescription:
  "Midnight Bloom de Victoria's Secret é um body splash Floral Feminino. Sua fragrância combina delicadas notas florais com um toque quente e aveludado de âmbar, criando um aroma sofisticado, misterioso e envolvente. Perfeito para quem busca uma essência elegante e marcante, ideal para destacar a feminilidade com um perfume confortável e irresistível, proporcionando uma sensação de charme e confiança a cada borrifada.",

  notes: {
  top: ["Notas Florais Delicadas"],
  heart: ["Jasmim"],
},

intensity: "Moderada · Envolvente",
intensityLevel: 80,

longevity: "4-6 horas",
longevityLevel: 80,

projection: "Moderada",
projectionLevel: 65,

sweetness: "Floral Aveludado",
sweetnessLevel: 60,

occasions: [
  "Noites",
  "Encontros",
  "Eventos",
  "Uso diário",
],

season: [
  "Outono",
  "Inverno",
],

  howToUse:
  "Aplique o Body Splash diretamente sobre a pele limpa, concentrando a borrifada nos pulsos, pescoço e colo. Para uma experiência ainda mais marcante, utilize após o banho ou combinado com um hidratante da mesma fragrância. Reaplique durante o dia para manter a pele delicadamente perfumada e com sensação de frescor."
},
{
  id: 4,
  name: "Radiant Aura",
  brand: "Stella Dustin",
  type: "Body Splash",
  gender: "Feminino",
  size: "250 ml",
  price: 65.67,
  image: "/radiantauraB.png",
  inStock: true,

  profileDescription:
  "Midnight Bloom de Victoria's Secret é um body splash Floral Feminino. Sua fragrância combina delicadas notas florais com um toque quente e aveludado de âmbar, criando um aroma sofisticado, misterioso e envolvente. Perfeito para quem busca uma essência elegante e marcante, ideal para destacar a feminilidade com um perfume confortável e irresistível, proporcionando uma sensação de charme e confiança a cada borrifada.",

  notes: {
  top: ["Notas Frescas"],
  heart: ["Flores Brancas"],
},

intensity: "Suave · Luminoso",
intensityLevel: 65,

longevity: "3-5 horas",
longevityLevel: 70,

projection: "Leve a Moderada",
projectionLevel: 50,

sweetness: "Suave",
sweetnessLevel: 45,

occasions: [
  "Uso diário",
  "Pós-banho",
  "Trabalho",
  "Passeios",
],

season: [
  "Primavera",
  "Verão",
],

  howToUse:
  "Aplique o Body Splash diretamente sobre a pele limpa, concentrando a borrifada nos pulsos, pescoço e colo. Para uma experiência ainda mais marcante, utilize após o banho ou combinado com um hidratante da mesma fragrância. Reaplique durante o dia para manter a pele delicadamente perfumada e com sensação de frescor."
}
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
  const [season, setSeason]= useState();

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