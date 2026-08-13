import { useEffect, useState } from "react";
import { useCart } from "../../Components/Context/CartContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import styles from "./CremeDetalhes.module.css";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export default function CremeDetalhes() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [creme, setCreme] = useState(
    location.state?.creme || null
  );

  useEffect(() => {
    if (location.state?.creme) {
      sessionStorage.setItem(
        "selectedCreme",
        JSON.stringify(location.state.creme)
      );

      setCreme(location.state.creme);
      return;
    }

    const savedCreme = sessionStorage.getItem("selectedCreme");

    if (savedCreme) {
      setCreme(JSON.parse(savedCreme));
    }
  }, [location.state]);

  const decreaseQuantity = () => {
    setQuantity((current) =>
      current > 1 ? current - 1 : 1
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

 const handleAddToCart = () => {
  if (
  !creme ||
  creme.price === null ||
  !creme.inStock
) {
  return;
}


  addToCart(
    {
      cartId: `creme-${creme.id}`,
      id: creme.id,
      name: creme.name,
      brand: creme.brand,
      category: "Creme",
      size: creme.size,
      price: creme.price,
      image: creme.image,
    },
    quantity
  );

  navigate("/carrinho");
};

  if (!creme) {
    return (
      <main className={styles.notFound}>
        <h1>Produto não encontrado</h1>

        <p>
          Não foi possível carregar as informações deste
          produto.
        </p>

        <button
          type="button"
          onClick={() => navigate("/cremes")}
        >
          Voltar para cremes
        </button>
      </main>
    );
  }

  const totalPrice =
    creme.price !== null
      ? creme.price * quantity
      : null;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <Link to="/">Início</Link>

          <span>/</span>

          <Link to="/cremes">Cremes</Link>

          <span>/</span>

          <strong>{creme.name}</strong>
        </nav>

        <section className={styles.productSection}>
          <div className={styles.gallery}>
            {creme.badge && (
              <span className={styles.badge}>
                {creme.badge}
              </span>
            )}

            <div className={styles.imageArea}>
              <img
                src={creme.image}
                alt={creme.name}
                className={styles.productImage}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/600x700/111111/d5b56d?text=Yara+Body+Cream";
                }}
              />
            </div>
          </div>

          <div className={styles.productInfo}>
            <span className={styles.brand}>
              {creme.brand}
            </span>
            <div
  className={`${styles.stockStatus} ${
    creme.inStock
      ? styles.inStock
      : styles.outOfStock
  }`}
>
  <span className={styles.stockDot}></span>

  {creme.inStock
    ? "EM ESTOQUE"
    : "ESGOTADO"}
</div>

            <h1>{creme.name}</h1>

            <div className={styles.divider} />

            <div className={styles.productMeta}>
              {creme.size && (
                <div>
                  <span>Tamanho</span>
                  <strong>{creme.size}</strong>
                </div>
              )}

              {creme.skinType && (
                <div>
                  <span>Tipo de pele</span>
                  <strong>{creme.skinType}</strong>
                </div>
              )}
            </div>

            <div className={styles.priceArea}>
              <strong className={styles.price}>
                {creme.price !== null
                  ? formatPrice(creme.price)
                  : "Consulte"}
              </strong>

              {creme.price !== null && (
                <span className={styles.installment}>
                  ou em até 2x de{" "}
                  {formatPrice(creme.price / 2)} sem juros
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
      onClick={decreaseQuantity}
      disabled={quantity === 1}
      aria-label="Diminuir quantidade"
    >
      −
    </button>

    <span>{quantity}</span>

    <button
      type="button"
      onClick={increaseQuantity}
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
    creme.price === null ||
    !creme.inStock
  }
>
  <i className="bi bi-bag-plus" />

  {!creme.inStock
    ? "PRODUTO ESGOTADO"
    : creme.price === null
    ? "PRODUTO INDISPONÍVEL"
    : "ADICIONAR AO CARRINHO"}
</button>
</div>

            {totalPrice !== null && quantity > 1 && (
              <p className={styles.total}>
                Total:{" "}
                <strong>{formatPrice(totalPrice)}</strong>
              </p>
            )}
          </div>
        </section>

        <section className={styles.detailsSection}>
  <div className={styles.tabs}>
    <button
      type="button"
      className={
        activeTab === "description"
          ? styles.activeTab
          : ""
      }
      onClick={() => setActiveTab("description")}
    >
      Descrição
    </button>

    <button
      type="button"
      className={
        activeTab === "texture"
          ? styles.activeTab
          : ""
      }
      onClick={() => setActiveTab("texture")}
    >
      Textura & aroma
    </button>

    <button
      type="button"
      className={
        activeTab === "benefits"
          ? styles.activeTab
          : ""
      }
      onClick={() => setActiveTab("benefits")}
    >
      Benefícios
    </button>
  </div>

  <div className={styles.tabContents}>
    {activeTab === "description" && (
      <article className={styles.descriptionContent}>
        <h2>Descrição</h2>

        {creme.description ? (
          creme.description
            .split(/\n\s*\n/)
            .filter((paragraph) => paragraph.trim())
            .map((paragraph, index) => (
              <p key={index}>{paragraph.trim()}</p>
            ))
        ) : (
          <p>Descrição não cadastrada.</p>
        )}
      </article>
    )}

    {activeTab === "texture" && (
      <article className={styles.textureContent}>
        <h2>Textura & aroma</h2>

        <p>
          {creme.textureDescription ||
            "Informações sobre textura e aroma não cadastradas."}
        </p>
      </article>
    )}

    {activeTab === "ingredients" && (
      <article className={styles.ingredientsContent}>
        <h2>Ingredientes</h2>

        {creme.ingredients ? (
          creme.ingredients
            .split(/\n\s*\n/)
            .filter((paragraph) => paragraph.trim())
            .map((paragraph, index) => (
              <p key={index}>{paragraph.trim()}</p>
            ))
        ) : (
          <p>Ingredientes não cadastrados.</p>
        )}
      </article>
    )}

    {activeTab === "benefits" && (
      <article className={styles.benefitsContent}>
        <h2>Benefícios</h2>

        {Array.isArray(creme.benefits) &&
        creme.benefits.length > 0 ? (
          <ul className={styles.benefitsList}>
            {creme.benefits.map((benefit, index) => (
              <li key={index}>
                <i
                  className="bi bi-check-circle-fill"
                  aria-hidden="true"
                />

                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            Nenhum benefício foi cadastrado para este
            produto.
          </p>
        )}
      </article>
    )}
  </div>
</section>
      </div>
    </main>
  );
}