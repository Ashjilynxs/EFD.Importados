import { useMemo, useState } from "react";
import { Link} from "react-router-dom";

import { useCart } from "../../Components/Context/CartContext";
import styles from "./Carrinho.module.css";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export default function Carrinho() {
  const {
    cartItems,
    cartCount,
    subtotal,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] =
    useState("");
  const [couponMessage, setCouponMessage] =
    useState("");

  const [cep, setCep] = useState("");
  const [shipping, setShipping] = useState(0);
  const [shippingMessage, setShippingMessage] =
    useState("");

  const discount = useMemo(() => {
    if (appliedCoupon === "EFD10") {
      return subtotal * 0.1;
    }

    return 0;
  }, [appliedCoupon, subtotal]);

  const total = subtotal - discount + shipping;

  const handleCoupon = () => {
    const normalizedCoupon = coupon
      .trim()
      .toUpperCase();

    if (!normalizedCoupon) {
      setCouponMessage("Digite um cupom.");
      return;
    }

    if (normalizedCoupon === "EFD10") {
      setAppliedCoupon(normalizedCoupon);
      setCouponMessage(
        "Cupom aplicado: 10% de desconto."
      );
      return;
    }

    setAppliedCoupon("");
    setCouponMessage("Cupom inválido.");
  };

  
  const handleCheckout = () => {
  if (cartItems.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }


  const whatsappNumber = "5511999999999";

  const productsMessage = cartItems
    .map((item, index) => {
      const quantity = Number(item.quantity) || 1;
      const price = Number(item.price) || 0;
      const itemTotal = price * quantity;

      return [
        `${index + 1}. *${item.name}*`,
        item.brand ? `Marca: ${item.brand}` : null,
        item.size ? `Tamanho: ${item.size}` : null,
        `Quantidade: ${quantity}`,
        `Valor unitário: ${formatPrice(price)}`,
        `Total do item: ${formatPrice(itemTotal)}`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const couponText = appliedCoupon
    ? `Cupom aplicado: ${appliedCoupon}`
    : "Cupom aplicado: nenhum";

  const message = [
    "Olá! Gostaria de finalizar este pedido:",
    "",
    "*PRODUTOS*",
    productsMessage,
    "",
    "*RESUMO DO PEDIDO*",
    `Quantidade de itens: ${cartCount}`,
    `Subtotal: ${formatPrice(subtotal)}`,
    couponText,
    `Desconto: ${formatPrice(discount)}`,
    shipping > 0
      ? `Frete: ${formatPrice(shipping)}`
      : "Frete: a calcular",
    `*Total: ${formatPrice(total)}*`,
    "",
    "Poderia confirmar a disponibilidade e as formas de pagamento?",
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}` +
    `?text=${encodeURIComponent(message)}`;

  window.open(
    whatsappUrl,
    "_blank",
    "noopener,noreferrer"
  );
};

  if (cartItems.length === 0) {
    return (
      <main className={styles.emptyPage}>
        <div className={styles.emptyContent}>
          <span className={styles.emptyIcon}>
            <i className="bi bi-bag" />
          </span>

          <span className={styles.eyebrow}>
            SEU CARRINHO
          </span>

          <h1>
            Seu carrinho está <em>vazio</em>
          </h1>

          <p>
            Adicione perfumes, cremes, body splashes
            ou monte um kit personalizado.
          </p>

          <Link to="/perfumes">
            VER PRODUTOS
            <i className="bi bi-arrow-right" />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/">INÍCIO</Link>
        <span>/</span>
        <strong>CARRINHO</strong>
      </div>

      <section className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            SEU CARRINHO
          </span>

          <h1>
            Itens Selecionados{" "}
            <em>({cartCount})</em>
          </h1>
        </div>

        <div className={styles.checkoutSteps}>
          <div className={styles.activeCheckoutStep}>
            <span>
              <i className="bi bi-bag" />
            </span>
          </div>

          <small>
            CARRINHO 
          </small>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.leftColumn}>
          <div className={styles.products}>
            {cartItems.map((item) => {
              const itemTotal =
                Number(item.price) * item.quantity;

              return (
                <article
                  key={item.id}
                  className={styles.productCard}
                >
                  <div className={styles.productImage}>
                    <img
                      src={
                        item.image ||
                        "/images/placeholder-produto.png"
                      }
                      alt={item.name}
                    />
                  </div>

                  <div className={styles.productDetails}>
                    <div
                      className={
                        styles.productLabels
                      }
                    >
                      <span>
                        {item.category ||
                          "PRODUTO PREMIUM"}
                      </span>

                      <strong>
                        <i className="bi bi-circle-fill" />
                        EM ESTOQUE
                      </strong>
                    </div>

                    <h2>{item.name}</h2>

                    <p>
                      {item.brand &&
                        `${item.brand} · `}
                      {item.size ||
                        item.description ||
                        "Produto selecionado"}
                    </p>

                    {item.rating && (
                      <div
                        className={
                          styles.productRating
                        }
                      >
                        <span>★★★★★</span>
                        <small>
                          ({item.rating})
                        </small>
                      </div>
                    )}

                    <div
                      className={
                        styles.quantityControl
                      }
                    >
                      <button
                        type="button"
                        aria-label="Diminuir quantidade"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label="Aumentar quantidade"
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className={styles.productPrice}>
                    <button
                      type="button"
                      className={styles.removeButton}
                      aria-label={`Remover ${item.name}`}
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      <i className="bi bi-x-lg" />
                    </button>

                    {item.oldPrice && (
                      <small>
                        {formatPrice(
                          Number(item.oldPrice) *
                            item.quantity
                        )}
                      </small>
                    )}

                    <strong>
                      {formatPrice(itemTotal)}
                    </strong>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.actionBox}>
            <h3>
              <span />
              CUPOM DE DESCONTO
            </h3>

            <div className={styles.inputRow}>
              <input
                type="text"
                value={coupon}
                onChange={(event) =>
                  setCoupon(event.target.value)
                }
                placeholder="DIGITE SEU CUPOM..."
              />

              <button
                type="button"
                onClick={handleCoupon}
              >
                APLICAR
              </button>
            </div>

            {couponMessage && (
              <p
                className={
                  appliedCoupon
                    ? styles.successMessage
                    : styles.errorMessage
                }
              >
                {couponMessage}
              </p>
            )}
          </div>

          <div className={styles.bottomActions}>
            <Link to="/perfumes">
              <i className="bi bi-arrow-left" />
              CONTINUAR COMPRANDO
            </Link>

            <button
              type="button"
              onClick={clearCart}
            >
              <i className="bi bi-trash" />
              LIMPAR CARRINHO
            </button>
          </div>
        </div>

        <aside className={styles.rightColumn}>
          <div className={styles.summary}>
            <h2>
              <span />
              RESUMO DO PEDIDO
            </h2>

            <div className={styles.summaryProducts}>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className={styles.summaryItem}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      QTD: {item.quantity}
                    </small>
                  </div>

                  <span>
                    {formatPrice(
                      Number(item.price) *
                        item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.summaryValues}>
              <div>
                <span>SUBTOTAL</span>
                <strong>
                  {formatPrice(subtotal)}
                </strong>
              </div>

              <div>
                <span>ECONOMIA TOTAL</span>
                <strong>
                  {discount > 0
                    ? formatPrice(discount)
                    : "R$ 0,00"}
                </strong>
              </div>
            </div>

            <div className={styles.total}>
              <span>TOTAL</span>

              <div>
                <strong>{formatPrice(total)}</strong>

                <small>
                  ou em até 2x de{" "}
                  {formatPrice(total / 2)}
                </small>
              </div>
            </div>

            <button
  type="button"
  className={styles.checkoutButton}
  onClick={handleCheckout}
>
  <i className="bi bi-whatsapp" />
  FINALIZAR PELO WHATSAPP
</button>

            <p className={styles.securePurchase}>
              <i className="bi bi-shield-lock" />
              Compra 100% segura e protegida
            </p>
          </div>

        </aside>
      </section>
    </main>
  );
}