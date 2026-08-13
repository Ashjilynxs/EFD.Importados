import { useState } from "react";
import {
  useLocation,
  useNavigate,
  Link,
} from "react-router-dom";

import { useCart } from "../../Components/Context/CartContext";
import styles from "./PerfumeDetalhes.module.css";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export default function PerfumeDetalhes() {
  const location = useLocation();
const navigate = useNavigate();
const { addToCart } = useCart();

const [quantity, setQuantity] = useState(1);
  const perfumeFromLink = location.state?.perfume;

  const perfumeFromStorage = JSON.parse(
    sessionStorage.getItem("selectedPerfume")
  );

  const perfume =
    perfumeFromLink || perfumeFromStorage;
const decreaseQuantity = () => {
  setQuantity((current) => Math.max(1, current - 1));
};

const increaseQuantity = () => {
  setQuantity((current) => current + 1);
};

const handleAddToCart = () => {
  if (
  !perfume ||
  perfume.price === null ||
  !perfume.inStock
) {
  return;
}

  addToCart(
    {
      cartId: `perfume-${perfume.id}`,
      id: perfume.id,
      name: perfume.name,
      brand: perfume.brand,
      category: "Perfume",
      size: perfume.size,
      price: perfume.price,
      image: perfume.image,
    },
    quantity
  );

  navigate("/carrinho");
};
  if (!perfume) {
    return (
      <main className={styles.notFound}>
        <h1>Perfume não encontrado</h1>

        <Link to="/perfumes">
          Voltar para os perfumes 
        </Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.productSection}>
        <div className="container">
          <div className={styles.productLayout}>
            <div className={styles.imageArea}>
              {perfume.badge && (
                <span className={styles.badge}>
                  {perfume.badge}
                </span>
              )}

              <img
                src={perfume.image}
                alt={perfume.name}
              />
            </div>

            <div className={styles.productInfo}>
              <Link
                to="/perfumes"
                className={styles.backLink}
              >
                ← Voltar para perfumes
              </Link>

              <span className={styles.brand}>
                {perfume.brand}
              </span>
              <div
  className={`${styles.stockStatus} ${
    perfume.inStock
      ? styles.inStock
      : styles.outOfStock
  }`}
>
  <span className={styles.stockDot}></span>

  {perfume.inStock
    ? "EM ESTOQUE"
    : "ESGOTADO"}
</div>

              <h1>{perfume.name}</h1>

              <p className={styles.subtitle}>
                {perfume.concentration} — {perfume.family}
              </p>

              <div className={styles.priceArea}>
                <strong>
                  {perfume.price !== null
                    ? formatPrice(perfume.price)
                    : "Consulte"}
                </strong>

                {perfume.oldPrice && (
                  <del>
                    {formatPrice(perfume.oldPrice)}
                  </del>
                )}

                {perfume.price !== null && (
                  <p>
                    Ou 2x de{" "}
                    <b>
                      {formatPrice(
                        perfume.price / 2
                      )}
                    </b>{" "}
                    sem juros
                  </p>
                )}
              </div>

              <div className={styles.sizeArea}>
                <span>Tamanho</span>

                <button type="button">
                  {perfume.size}
                </button>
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
    perfume.price === null ||
    !perfume.inStock
  }
>
  <i className="bi bi-bag-plus" />

  {!perfume.inStock
    ? "PRODUTO ESGOTADO"
    : perfume.price === null
    ? "PRODUTO INDISPONÍVEL"
    : "ADICIONAR AO CARRINHO"}
</button>
</div>

{perfume.price !== null && quantity > 1 && (
  <p className={styles.totalPrice}>
    Total:{" "}
    <strong>
      {formatPrice(perfume.price * quantity)}
    </strong>
  </p>
)}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className="container">
          <div className={styles.detailsLayout}>
            <div>
              <span className={styles.eyebrow}>
                Sobre o perfume
              </span>

              <h2>{perfume.name}</h2>

              <p>
                {perfume.description ||
                  "Descrição ainda não cadastrada."}
              </p>
            </div>

            <div>
              <span className={styles.eyebrow}>
                Características
              </span>

              <div className={styles.characteristics}>
                <div>
                  <span>Concentração</span>
                  <strong>
                    {perfume.concentration}
                  </strong>
                </div>

                <div>
                  <span>Família olfativa</span>
                  <strong>{perfume.family}</strong>
                </div>

                <div>
                  <span>Gênero</span>
                  <strong>{perfume.gender}</strong>
                </div>

                <div>
                  <span>Origem</span>
                  <strong>
                    {perfume.origin ||
                      "Não informado"}
                  </strong>
                </div>

                <div>
                  <span>Fixação</span>
                  <strong>
                    {perfume.longevity ||
                      "Não informado"}
                  </strong>
                </div>

                <div>
                  <span>Ocasiões</span>
                  <strong>
                    {perfume.occasion ||
                      "Não informado"}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {perfume.notes && (
            <div className={styles.notesSection}>
              <span className={styles.eyebrow}>
                Notas olfativas
              </span>

              <div className={styles.notesGrid}>
                <div>
                  <h3>Notas de saída</h3>
                  <p>
                    {perfume.notes.top.join(" · ")}
                  </p>
                </div>

                <div>
                  <h3>Notas de coração</h3>
                  <p>
                    {perfume.notes.heart.join(" · ")}
                  </p>
                </div>

                <div>
                  <h3>Notas de fundo</h3>
                  <p>
                    {perfume.notes.base.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}