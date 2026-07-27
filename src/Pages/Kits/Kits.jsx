import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Kits.module.css";

const kits = [
  {
    id: 1,
    name: "Kit Royal Gold",
    category: "Masculino",
    type: "Kit Presente",
    description: "Perfume, body splash e creme corporal.",
    price: 249.9,
    oldPrice: null,
    image: "/kit-royal-gold.png",
    badge: "MAIS VENDIDO",
    items: 3,
  },
  {
    id: 2,
    name: "Kit Radiant Aura",
    category: "Feminino",
    type: "Kit Presente",
    description: "Body splash e loção corporal.",
    price: 159.9,
    oldPrice: 189.9,
    image: "/kit-radiant-aura.png",
    badge: "NOVIDADE",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 3,
    name: "Kit Golden Elegance",
    category: "Masculino",
    type: "Kit Presente",
    description: "Perfume e hidratante corporal.",
    price: 219.9,
    image: "/kit-golden-elegance.png",
    badge: "PREMIUM",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 4,
    name: "Kit Floral Encanto",
    category: "Feminino",
    type: "Kit Presente",
    description: "Perfume, body splash e creme.",
    price: 199.9,
    oldPrice: 229.9,
    image: "/kit-floral-encanto.png",
    badge: "OFERTA",
    items: 3,
    availability: "Em estoque",
  },
  {
    id: 5,
    name: "Kit Essência Árabe",
    category: "Masculino",
    type: "Kit Presente",
    description: "Perfume árabe e body splash.",
    price: 189.9,
    image: "/kit-essencia-arabe.png",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 6,
    name: "Kit Love Spell",
    category: "Feminino",
    type: "Kit Presente",
    description: "Body splash e creme perfumado.",
    price: 179.9,
    image: "/kit-love-spell.png",
    badge: "VICTORIA'S SECRET",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 7,
    name: "Kit Bare Vanilla",
    category: "Feminino",
    type: "Kit Presente",
    description: "Body splash e hidratante corporal.",
    price: 179.9,
    image: "/kit-bare-vanilla.png",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 8,
    name: "Kit Midnight Bloom",
    category: "Feminino",
    type: "Kit Presente",
    description: "Body splash e creme corporal.",
    price: 179.9,
    image: "/kit-midnight-bloom.png",
    badge: "ELEGANTE",
    items: 2,
    availability: "Em estoque",
  },
  {
    id: 9,
    name: "Kit Yara Collection",
    category: "Feminino",
    type: "Kit Presente",
    description: "Perfumes e creme corporal Yara.",
    price: 299.9,
    oldPrice: 349.9,
    image: "/kit-yara-collection.png",
    badge: "EXCLUSIVO",
    items: 4,
    availability: "Em estoque",
  },
];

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
  {
    icon: "bi-shield-check",
    title: "Compra segura",
    text: "Produtos selecionados com qualidade e procedência.",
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

          <p>{kit.description}</p>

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
                    <p>
                      Selecione de 2 a 6 itens do nosso catálogo
                      completo.
                    </p>
                  </div>
                </div>

                <div className={styles.customStep}>
                  <span className={styles.stepNumber}>2</span>

                  <div>
                    <strong>Personalize a Embalagem</strong>
                    <p>
                      Escolha a cor, a fita e adicione uma mensagem
                      personalizada.
                    </p>
                  </div>
                </div>

                <div className={styles.customStep}>
                  <span className={styles.stepNumber}>3</span>

                  <div>
                    <strong>Receba com Desconto</strong>
                    <p>
                      Ganhe até 20% de desconto automaticamente
                      no kit.
                    </p>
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
                src="/kit-personalizado.png"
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