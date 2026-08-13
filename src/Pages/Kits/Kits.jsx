import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Kits.module.css";

const kits = [
  {
    id: 1,
    name: "Kit Radiant Aura",
    category: "Feminino",
    type: "Kit Presente",
    quickdescription: "Body splash e creme corporal.",
    price: 110,
    oldPrice: null,
    image: "/radiantauraK.png",
      inStock: true,
    description: `
O Kit Radiant Aura foi desenvolvido para proporcionar uma experiência completa de cuidado e perfumação da pele. A combinação do Body Splash com a Loção Corporal oferece hidratação prolongada enquanto deixa uma fragrância delicada e envolvente ao longo do dia.

Sua fórmula enriquecida com Niacinamida auxilia na hidratação da pele, proporcionando toque macio e sensação de conforto. A loção corporal complementa o body splash, intensificando a fragrância e aumentando sua fixação.

Ideal para uso diário ou para presentear alguém especial, o Kit Radiant Aura une elegância, sofisticação e excelente custo-benefício em uma embalagem exclusiva da Stella Dustin.
`,
    badge: null,
    availability: "Em estoque",
    items: 2,
  },
  {
    id: 2,
    name: "Kit Aries Shimmer",
    category: "Feminino",
    type: "Kit Presente",
    quickdescription: "Body splash e creme corporal.",
    price: 110,
    oldPrice: null,
      inStock: true,
    description: `
O Kit Aries Shimmer foi criado para mulheres que gostam de destacar sua personalidade com brilho e sofisticação.

A Loção Corporal Shimmer hidrata profundamente enquanto deixa partículas luminosas delicadas sobre a pele. O Body Splash complementa a experiência com uma fragrância elegante que acompanha você durante todo o dia.

Uma combinação perfeita para ocasiões especiais ou para quem deseja adicionar um toque de glamour à rotina diária de cuidados.
`,
    image: "/ariesK.png",
    badge: null,
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 3,
    name: "Kit Honey Dream",
    category: "Feminino",
    type: "Kit Presente",
    quickdescription: "Perfume e creme corporal.",
    price: 110,
    image: "/honeydreamK.png",
      inStock: true,
    description: `
O Kit Honey Dream combina uma fragrância marcante e sofisticada com hidratação intensa para a pele. O Body Splash perfuma suavemente, enquanto a Loção Corporal ajuda a manter a pele hidratada, macia e delicadamente perfumada por muito mais tempo.

Sua fragrância adocicada e envolvente torna este kit perfeito para quem busca elegância e feminilidade em qualquer ocasião.

Além da excelente apresentação, é uma ótima opção para presentear ou transformar sua rotina de autocuidado em um momento ainda mais especial.
`,
    badge: null,
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 4,
    name: "Kit Vanilla Dream",
    category: "Feminino",
    type: "Kit Presente",
    quickdescription: "Body splash e creme corporal.",
    price: 110,
    oldPrice: null,
      inStock: true,
    description: `
O Kit Vanilla Dream reúne o Body Splash e a Loção Corporal em uma combinação elegante inspirada nas notas suaves e aconchegantes da baunilha.

A loção corporal proporciona hidratação diária, enquanto o body splash deixa uma fragrância delicada e confortável na pele, criando uma sensação prolongada de frescor e bem-estar.

Perfeito para quem aprecia perfumes suaves, sofisticados e ideais para qualquer momento do dia.
`,
    image: "/vanilladreamK.png",
    badge: null,
    items: 2,
    availability: "Em estoque",
  },
]
const benefits = [
  {
    icon: "bi-gift",
    title: "Presente completo",
    text: "Kits preparados para surpreender em qualquer ocasião.",
  },
  {
    icon: "bi-stars",
    title: "Produtos selecionados",
    text: "Combinações escolhidas para criar uma experiência especial.",
  },
  {
    icon: "bi-box-seam",
    title: "Embalagem especial",
    text: "Apresentação elegante e pronta para presentear.",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function KitCard({ kit }) {
  const saveSelectedKit = () => {
    sessionStorage.setItem("selectedKit", JSON.stringify(kit));
  };

  return (
    <Link
      to={`/kits/${kit.id}`}
      state={{ kit }}
      onClick={saveSelectedKit}
      className={styles.cardLink}
    >
      <article className={styles.card}>
        <div className={styles.cardImageArea}>
          {kit.badge && (
            <span className={styles.badge}>
              {kit.badge}
            </span>
          )}

           <img
            src={kit.image}
            alt={kit.name}
            className={styles.productImage}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/500x500/111111/c9a14a?text=Kit+Presente";
            }}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>
            <span>{kit.category}</span>
            <span>
              {kit.items} {kit.items === 1 ? "item" : "itens"}
            </span>
          </div>

          <h3>{kit.name}</h3>

          <p>{kit.quickdescription}</p>

          <div className={styles.availability}>
            <span />
            {kit.availability}
          </div>

          <div className={styles.priceRow}>
            <div>
              {kit.oldPrice && (
                <del>{formatPrice(kit.oldPrice)}</del>
              )}

              <strong>{formatPrice(kit.price)}</strong>
            </div>

            <small>
              ou 2x de {formatPrice(kit.price / 2)}
            </small>
          </div>

          <div className={styles.detailsButton}>
            VER DETALHES
            <i className="bi bi-arrow-right" />
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Kits() {
  const [sort, setSort] = useState("relevance");
  const [category, setCategory] = useState("Todos");

  const filteredKits = useMemo(() => {
    let result = [...kits];

    if (category !== "Todos") {
      result = result.filter(
        (kit) => kit.category === category
      );
    }

    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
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
  }, [sort, category]);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              PRESENTES ESPECIAIS
            </span>

            <h1>
              Kits &amp; <em>Presentes</em>
            </h1>

            <p>
              Combinações cuidadosamente selecionadas para
              transformar cada momento em uma lembrança especial.
            </p>

            <a href="#catalogo" className={styles.heroButton}>
              CONHECER OS KITS
              <i className="bi bi-arrow-down" />
            </a>
          </div>

          <div className={styles.heroDecoration}>
            <i className="bi bi-gift-fill" />
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className="container">
          <div className={styles.benefitsGrid}>
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className={styles.benefitCard}
              >
                <div className={styles.benefitIcon}>
                  <i className={`bi ${benefit.icon}`} />
                </div>

                <div>
                  <h2>{benefit.title}</h2>
                  <p>{benefit.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="catalogo"
        className={styles.catalog}
      >
        <div className="container">
          <header className={styles.catalogHeader}>
            <div>
              <span className={styles.sectionEyebrow}>
                NOSSA SELEÇÃO
              </span>

              <h2>
                Encontre o kit <em>perfeito</em>
              </h2>

              <p>
                Presentes para celebrar momentos, pessoas e
                histórias especiais.
              </p>
            </div>

            <span className={styles.resultCount}>
              {filteredKits.length} kit
              {filteredKits.length !== 1 ? "s" : ""}
            </span>
          </header>

          <div className={styles.filters}>
            <div className={styles.categoryButtons}>
              {["Todos", "Feminino", "Masculino"].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      category === item
                        ? styles.activeCategory
                        : ""
                    }
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                )
              )}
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
            {filteredKits.map((kit) => (
              <KitCard key={kit.id} kit={kit} />
            ))}
          </div>

          {filteredKits.length === 0 && (
            <div className={styles.empty}>
              <i className="bi bi-gift" />
              <h3>Nenhum kit encontrado</h3>
              <p>
                Tente selecionar uma categoria diferente.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.customSection}>
        <div className="container">
          <div className={styles.customContent}>
            <div className={styles.customText}>
              <span className={styles.customEyebrow}>
                MONTE SEU KIT
              </span>

              <h2>
                Kit <em>Personalizado</em> sob Medida
              </h2>

              <p className={styles.customDescription}>
                Escolha seus produtos favoritos e nós montamos
                um kit exclusivo com embalagem premium. Perfeito
                para presentear com um toque pessoal único.
              </p>

              <div className={styles.customSteps}>
                <div className={styles.customStep}>
                  <span className={styles.stepNumber}>1</span>

                  <div>
                    <strong>Escolha os Produtos</strong>
                  </div>
                </div>

                <div className={styles.customStep}>
                  <span className={styles.stepNumber}>2</span>

                  <div>
                    <strong>Personalize a Embalagem</strong>
                  </div>
                </div>

                <div className={styles.customStep}>
                  <span className={styles.stepNumber}>3</span>

                  <div>
                    <strong>Receba com Desconto</strong>
                  </div>
                </div>
              </div>

              <Link
                to="/MonteSeuKit"
                className={styles.customButton}
              >
                <i className="bi bi-magic" />
                MONTAR MEU KIT
              </Link>
            </div>

            <div className={styles.customImage}>
              <img
                src="/monteseukit.png"
                alt="Produtos para montagem de kit personalizado"
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/600x450/17130f/c9a14a?text=Monte+Seu+Kit";
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}