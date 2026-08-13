import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import { useCart } from "../../Components/Context/CartContext";
import styles from "./KitsDetalhes.module.css";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export default function KitsDetalhes() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
const [ActiveTab, SetActiveTab] = useState("quickdescription");
  const [kit, setKit] = useState(
    location.state?.kit || null
  );

  useEffect(() => {
    if (location.state?.kit) {
      sessionStorage.setItem(
        "selectedKit",
        JSON.stringify(location.state.kit)
      );

      setKit(location.state.kit);
      return;
    }

    const savedKit =
      sessionStorage.getItem("selectedKit");

    if (!savedKit) {
      return;
    }

    try {
      const parsedKit = JSON.parse(savedKit);

      if (
        !id ||
        String(parsedKit.id) === String(id)
      ) {
        setKit(parsedKit);
      }
    } catch (error) {
      console.error(
        "Erro ao carregar kit salvo:",
        error
      );

      sessionStorage.removeItem("selectedKit");
    }
  }, [id, location.state]);

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const totalPrice = useMemo(() => {
    if (
  !kit ||
kit.price === null ||
  !kit.inStock
) {
  return;

    }

    return Number(kit.price) * quantity;
  }, [kit, quantity]);

  const handleAddToCart = () => {
    if (!kit || kit.price === null) {
      return;
    }

    addToCart(
      {
        cartId: `kit-${kit.id}`,
        id: kit.id,
        name: kit.name,
        brand: kit.brand || "EFD Importados",
        category: "Kit",
        size:
          kit.size ||
          `${kit.items?.length || 0} itens`,
        price: Number(kit.price),
        image: kit.image,
        quickdescription: kit.quickdescription,
        items: kit.items || [],
      },
      quantity
    );

    navigate("/carrinho");
  };

  if (!kit) {
    return (
      <main className={styles.notFound}>
        <i className="bi bi-gift" />

        <h1>Kit não encontrado</h1>

        <p>
          Não foi possível carregar as informações
          deste kit.
        </p>

        <Link to="/kits">
          Voltar para os kits
        </Link>
      </main>
    );
  }

  const kitItems = Array.isArray(kit.items)
    ? kit.items
    : [];

  const benefits = Array.isArray(kit.benefits)
    ? kit.benefits
    : [
        "Produtos selecionados",
        "Embalagem ideal para presente",
        "Produtos originais",
      ];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <Link to="/inicial">Início</Link>

          <span>/</span>

          <Link to="/kits">Kits</Link>

          <span>/</span>

          <strong>{kit.name}</strong>
        </nav>

        <section className={styles.productSection}>
          <div className={styles.gallery}>
            {kit.badge && (
              <span className={styles.badge}>
                {kit.badge}
              </span>
            )}

            <div className={styles.imageArea}>
              <img
                src={kit.image}
                alt={kit.name}
                className={styles.productImage}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://placehold.co/650x700/111111/d5b56d?text=Kit+EFD";
                }}
              />
            </div>
          </div>

          <div className={styles.productInfo}>
            <Link
              to="/kits"
              className={styles.backLink}
            >
              <i className="bi bi-arrow-left" />
              Voltar para kits
            </Link>

            <span className={styles.brand}>
              {kit.brand || "EFD Importados"}
            </span>
            <div
  className={`${styles.stockStatus} ${
    kit.inStock
      ? styles.inStock
      : styles.outOfStock
  }`}
>
  <span className={styles.stockDot}></span>

  {kit.inStock
    ? "EM ESTOQUE"
    : "ESGOTADO"}
</div>

            <h1>{kit.name}</h1>

            {kit.subtitle && (
              <p className={styles.subtitle}>
                {kit.subtitle}
              </p>
            )}

            <div className={styles.divider} />

            <div className={styles.productMeta}>
              <div>
                <span>Categoria</span>
                <strong>
                  {kit.category || "Kit presenteável"}
                </strong>
              </div>

              <div>
                <span>Conteúdo</span>
                <strong>
  {kit.size ||
    `${
      Array.isArray(kit.items)
        ? kit.items.length
        : Number(kit.items) || 0
    } ${
      (Array.isArray(kit.items)
        ? kit.items.length
        : Number(kit.items)) === 1
        ? "item"
        : "itens"
    }`}
</strong>
              </div>

              {kit.gender && (
                <div>
                  <span>Indicação</span>
                  <strong>{kit.gender}</strong>
                </div>
              )}
            </div>

            <div className={styles.priceArea}>
              {kit.oldPrice && (
                <del>
                  {formatPrice(kit.oldPrice)}
                </del>
              )}

              <strong className={styles.price}>
                {kit.price !== null
                  ? formatPrice(kit.price)
                  : "Consulte"}
              </strong>

              {kit.price !== null && (
                <span className={styles.installment}>
                  ou em até 2x de{" "}
                  {formatPrice(kit.price / 2)} sem juros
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
    kit.price === null ||
    !kit.inStock
  }
>
  <i className="bi bi-bag-plus" />

  {!kit.inStock
    ? "PRODUTO ESGOTADO"
    : kit.price === null
    ? "PRODUTO INDISPONÍVEL"
    : "ADICIONAR AO CARRINHO"}
</button>
            </div>

            {totalPrice !== null &&
              quantity > 1 && (
                <p className={styles.total}>
                  Total para {quantity} unidades:{" "}
                  <strong>
                    {formatPrice(totalPrice)}
                  </strong>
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
              onClick={() =>
                setActiveTab("description")
              }
            >
              DESCRIÇÃO
            </button>

            <button
              type="button"
              className={
                activeTab === "items"
                  ? styles.activeTab
                  : ""
              }
              onClick={() => setActiveTab("items")}
            >
              ITENS DO KIT
            </button>

            <button
              type="button"
              className={
                activeTab === "benefits"
                  ? styles.activeTab
                  : ""
              }
              onClick={() =>
                setActiveTab("benefits")
              }
            >
              BENEFÍCIOS
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === "description" && (
              <article>
                <span className={styles.eyebrow}>
                  SOBRE O KIT
                </span>

                <h2>{kit.name}</h2>

                {kit.description ? (
                  String(kit.description)
                    .split(/\n\s*\n/)
                    .filter((paragraph) =>
                      paragraph.trim()
                    )
                    .map((paragraph, index) => (
                      <p key={index}>
                        {paragraph.trim()}
                      </p>
                    ))
                ) : (
                  <p>
                    Um kit especial criado para
                    transformar momentos em lembranças
                    inesquecíveis.
                  </p>
                )}
              </article>
            )}

            {activeTab === "items" && (
              <article>
                <span className={styles.eyebrow}>
                  CONTEÚDO DA EMBALAGEM
                </span>

                <h2>O que acompanha este kit</h2>

                {kitItems.length > 0 ? (
                  <div className={styles.itemsGrid}>
                    {kitItems.map((item, index) => {
                      const itemName =
                        typeof item === "string"
                          ? item
                          : item.name;

                      const itemDescription =
                        typeof item === "object"
                          ? item.description ||
                            item.size
                          : null;

                      const itemImage =
                        typeof item === "object"
                          ? item.image
                          : null;

                      return (
                        <div
                          className={styles.kitItem}
                          key={`${itemName}-${index}`}
                        >
                          {itemImage ? (
                            <img
                              src={itemImage}
                              alt={itemName}
                            />
                          ) : (
                            <div
                              className={
                                styles.itemIcon
                              }
                            >
                              <i className="bi bi-check2" />
                            </div>
                          )}

                          <div>
                            <strong>{itemName}</strong>

                            {itemDescription && (
                              <span>
                                {itemDescription}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p>
                    Os itens deste kit ainda não foram
                    cadastrados.
                  </p>
                )}
              </article>
            )}

            {activeTab === "benefits" && (
              <article>
                <span className={styles.eyebrow}>
                  POR QUE ESCOLHER
                </span>

                <h2>Benefícios deste kit</h2>

                <ul className={styles.benefitsList}>
                  {benefits.map((benefit, index) => (
                    <li key={`${benefit}-${index}`}>
                      <i className="bi bi-check-circle-fill" />

                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}