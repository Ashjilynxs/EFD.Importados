import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import styles from "./BodySplashDetalhes.module.css";
import { useCart } from "../../Components/Context/CartContext";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export default function BodySplashDetalhes() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("profile");
  const [quantity, setQuantity] = useState(1);
  const [bodysplash, setBodysplash] = useState(
    location.state?.bodysplash || null
  );

  useEffect(() => {
    if (location.state?.bodysplash) {
      sessionStorage.setItem(
        "selectedBodysplash",
        JSON.stringify(location.state.bodysplash)
      );
      setBodysplash(location.state.bodysplash);
      return;
    }

    const saved = sessionStorage.getItem("selectedBodysplash");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!id || String(parsed.id) === String(id)) {
          setBodysplash(parsed);
        }
      } catch {
        sessionStorage.removeItem("selectedBodysplash");
      }
    }
  }, [id, location.state]);

  const totalPrice = useMemo(() => {
    if (!bodysplash || bodysplash.price === null) return null;
    return bodysplash.price * quantity;
  }, [bodysplash, quantity]);

  const handleAddToCart = () => {
  if (
  !bodysplash ||
  bodysplash.price === null ||
  !bodysplash.inStock
) {
  return;
}

  addToCart(
    {
      cartId: `bodysplash-${bodysplash.id}`,
      id: bodysplash.id,
      name: bodysplash.name,
      brand: bodysplash.brand,
      category: "Body Splash",
      size: bodysplash.size,
      price: bodysplash.price,
      image: bodysplash.image,
    },
    quantity
  );

  navigate("/carrinho");
};

  if (!bodysplash) {
    return (
      <main className={styles.notFound}>
        <h1>Produto não encontrado</h1>
        <p>Não foi possível carregar este body splash.</p>
        <button type="button" onClick={() => navigate("/bodysplash")}>
          Voltar para body splashes
        </button>
      </main>
    );
  }

  const notes = bodysplash.notes || {
    top: ["Baunilha", "Frutas suaves"],
    heart: ["Flores delicadas", "Acordes cremosos"],
    base: ["Almíscar", "Âmbar"],
  };

  const characteristics = [
    {
      label: "INTENSIDADE",
      value: bodysplash.intensity ,
      level: [bodysplash.intensityLevel],
    },
    {
      label: "DURAÇÃO",
      value: bodysplash.longevity,
      level: [bodysplash.longevityLevel],
    },
    {
      label: "PROJEÇÃO",
      value: bodysplash.projection,
      level: [bodysplash.projectionLevel],
    },
    {
      label: "DOÇURA",
      value: bodysplash.sweetness,
      level: [bodysplash.sweetnessLeve],
    },
  ];

  const occasions = bodysplash.occasions || [];
const seasons = bodysplash.season || [];


  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <Link to="/">Início</Link>
          <span>/</span>
          <Link to="/bodysplash">Body splashes</Link>
          <span>/</span>
          <strong>{bodysplash.name}</strong>
        </nav>

        <section className={styles.productSection}>
          <div className={styles.gallery}>
            {bodysplash.badge && (
              <span className={styles.badge}>{bodysplash.badge}</span>
            )}

            <div className={styles.imageArea}>
              <img
                src={bodysplash.image}
                alt={bodysplash.name}
                className={styles.productImage}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/650x750/111111/d6b45f?text=Body+Splash";
                }}
              />
            </div>
          </div>

          <div className={styles.productInfo}>
            <span className={styles.brand}>{bodysplash.brand}</span>
            <span className={styles.brand}>

</span>

<div
  className={`${styles.stockStatus} ${
    bodysplash.inStock
      ? styles.inStock
      : styles.outOfStock
  }`}
>
  <span className={styles.stockDot}></span>

  {bodysplash.inStock
    ? "EM ESTOQUE"
    : "ESGOTADO"}
</div>
            <h1>{bodysplash.name}</h1>
            <div className={styles.divider} />

            <div className={styles.productMeta}>
              <div>
                <span>Tamanho</span>
                <strong>{bodysplash.size || "Não informado"}</strong>
              </div>
              <div>
                <span>Tipo</span>
                <strong>{bodysplash.type || "Body Splash"}</strong>
              </div>
              <div>
                <span>Gênero</span>
                <strong>{bodysplash.gender || "Unissex"}</strong>
              </div>
            </div>

            <div className={styles.priceArea}>
              {bodysplash.oldPrice && (
                <del>{formatPrice(bodysplash.oldPrice)}</del>
              )}

              <strong className={styles.price}>
                {bodysplash.price !== null
                  ? formatPrice(bodysplash.price)
                  : "Consulte"}
              </strong>

              {bodysplash.price !== null && (
                <span className={styles.installment}>
                  ou em até 2x de {formatPrice(bodysplash.price / 2)} sem juros
                </span>
              )}
            </div>

            <div className={styles.purchaseArea}>
  <div
    className={styles.quantitySelector}
    aria-label="Selecionar quantidade"
  >
    <button
      type="button"
      onClick={() =>
        setQuantity((current) =>
          Math.max(1, current - 1)
        )
      }
      disabled={quantity === 1}
      aria-label="Diminuir quantidade"
    >
      −
    </button>

    <span>{quantity}</span>

    <button
      type="button"
      onClick={() =>
        setQuantity((current) => current + 1)
      }
      aria-label="Aumentar quantidade"
    >
      +
    </button>
  </div>

  <button
  type="button"
  className={styles.cartButton}
  onClick={handleAddToCart}
  disabled={
    bodysplash.price === null ||
    !bodysplash.inStock
  }
>
  <i className="bi bi-bag-plus" />

  {!bodysplash.inStock
    ? "PRODUTO ESGOTADO"
    : bodysplash.price === null
    ? "PRODUTO INDISPONÍVEL"
    : "ADICIONAR AO CARRINHO"}
</button>
</div>

            {totalPrice !== null && quantity > 1 && (
              <p className={styles.total}>
                Total: <strong>{formatPrice(totalPrice)}</strong>
              </p>
            )}
          </div>
        </section>

        <section className={styles.profileSection}>
          <div className={styles.tabs}>
            <button
              type="button"
              className={activeTab === "profile" ? styles.activeTab : ""}
              onClick={() => setActiveTab("profile")}
            >
              PERFIL OLFATIVO
            </button>

            <button
              type="button"
              className={activeTab === "howToUse" ? styles.activeTab : ""}
              onClick={() => setActiveTab("howToUse")}
            >
              COMO USAR
            </button>

            <button
              type="button"
              className={activeTab === "details" ? styles.activeTab : ""}
              onClick={() => setActiveTab("details")}
            >
              DETALHES
            </button>
          </div>

          {activeTab === "profile" && (
            <div className={styles.profileGrid}>
              <div>
                <span className={styles.sectionEyebrow}>NOTAS OLFATIVAS</span>

                <p className={styles.profileDescription}>
                  {bodysplash.profileDescription ||
                    bodysplash.description ||
                    "Uma combinação sofisticada de notas que perfuma a pele com leveza e personalidade."}
                </p>

                <div className={styles.noteGroups}>
                  {[
                    ["top", "NOTAS DE TOPO", "abertura vibrante", "bi-wind"],
                    ["heart", "NOTAS DE CORAÇÃO", "essência floral", "bi-heart-fill"],
                  ].map(([key, title, subtitle, icon]) => (
                    <article key={key} className={styles.noteCard}>
                      <div className={styles.noteIcon}>
                        <i className={`bi ${icon}`} />
                      </div>

                      <div>
                        <div className={styles.noteHeading}>
                          <strong>{title}</strong>
                          <span>— {subtitle}</span>
                        </div>

                        <div className={styles.noteTags}>
                          {(notes[key] || []).map((note) => (
                            <span key={note}>{note}</span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <span className={styles.sectionEyebrow}>CARACTERÍSTICAS</span>

                <div className={styles.characteristics}>
                  {characteristics.map((item) => (
                    <div key={item.label}>
                      <div className={styles.characteristicTop}>
                        <span>{item.label}</span>
                        <em>{item.value}</em>
                      </div>

                      <div className={styles.progressTrack}>
                        <span style={{ width: `${item.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.infoBlock}>
                  <span>OCASIÕES IDEAIS</span>

                  <div className={styles.tagList}>
                    {occasions.map((occasion) => (
                      <span key={occasion}>{occasion}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.infoBlock}>
  <span>ESTAÇÕES</span>

  <div className={styles.seasonList}>
    <div
      className={
        seasons.includes("Verão")
          ? styles.activeSeason
          : ""
      }
    >
      <i className="bi bi-sun" />
      <small>Verão</small>
    </div>

    <div
      className={
        seasons.includes("Primavera")
          ? styles.activeSeason
          : ""
      }
    >
      <i className="bi bi-brightness-high" />
      <small>Primavera</small>
    </div>

    <div
      className={
        seasons.includes("Outono")
          ? styles.activeSeason
          : ""
      }
    >
      <i className="bi bi-leaf" />
      <small>Outono</small>
    </div>

    <div
      className={
        seasons.includes("Inverno")
          ? styles.activeSeason
          : ""
      }
    >
      <i className="bi bi-snow" />
      <small>Inverno</small>
    </div>
  </div>
</div>
              </div>
            </div>
          )}

          {activeTab === "howToUse" && (
            <article className={styles.simpleContent}>
              <h2>Como usar</h2>
              <p>
                {bodysplash.howToUse}
              </p>
            </article>
          )}

          {activeTab === "details" && (
            <article className={styles.simpleContent}>
              <h2>Detalhes</h2>

              <dl className={styles.detailsList}>
                <div>
                  <dt>Marca</dt>
                  <dd>{bodysplash.brand}</dd>
                </div>
                <div>
                  <dt>Tipo</dt>
                  <dd>{bodysplash.type || "Body Splash"}</dd>
                </div>
                <div>
                  <dt>Gênero</dt>
                  <dd>{bodysplash.gender || "Unissex"}</dd>
                </div>
                <div>
                  <dt>Tamanho</dt>
                  <dd>{bodysplash.size || "Não informado"}</dd>
                </div>
              </dl>
            </article>
          )}
        </section>
      </div>
    </main>
  );
}