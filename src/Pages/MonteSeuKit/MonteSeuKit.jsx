import { useMemo, useState } from "react";
import styles from "./MonteSeuKit.module.css";

const steps = [
  { id: 1, label: "A CAIXA" },
  { id: 2, label: "PERFUMES" },
  { id: 3, label: "CUIDADOS" },
  { id: 4, label: "TOQUE FINAL" },
  { id: 5, label: "FINALIZAR" },
];

const boxes = [
  {
    id: 1,
    name: "Noir Classic – Caixa Presente",
    description:
      "Caixa preta elegante com acabamento sofisticado e laço de cetim, perfeita para deixar seu kit ainda mais especial.",
    price: 40,
    image: "/caixa-preto-preto.png",
    label: null,
  },
  {
    id: 2,
    name: "Noir Lux – Caixa Premium",
    description:
      "Caixa premium com acabamento sofisticado, fita de cetim dourada e detalhes elegantes para tornar seu kit ainda mais especial.",
    price: 59.90,
    image: "/caixa-pretoo-douradoo.png",
  },
];

const perfumes = [
  {
    id: 1,
    name: "Fakhar Black",
    gender: "Masculino",
    description: "Oriental Amadeirado",
    price: 219,
    image: "/fakharK.png",
  },
  {
    id: 2,
    name: "Hawas Black",
    gender: "Masculino",
    description: "Aromático Frutado",
    price: 229.5,
    image: "/hawasblackK.png",
  },
  {
    id: 3,
    name: "Legacy Intense",
    gender: "Masculino",
    description: "Aromática Amadeirada Especiada",
    price: 180,
    image: "/legacyintenseK.png",
  },
  {
    id: 4,
    name: "Sabah Al Ward",
    gender: "Feminino",
    description: "Âmbar Floral",
    price: 169,
    image: "/sabahK.png",
  },
  {
    id: 5,
    name: "Atheeri",
    gender: "Feminino",
    description: "Oriental Floral",
    price: 419.99,
    image: "/atheeriK.png",
  },
  {
    id: 6,
    name: "Secret Lovers",
    gender: "Feminino",
    description: "Oriental Frutado",
    price: 189,
    image: "/secretloversK.png",
  },
   {
    id: 7,
    name: "Invoke",
    gender: "Feminino",
    description: "Amadeirado Floral",
    price: 180,
    image: "/invokeK.png",
  },
   {
    id: 8,
    name: "Sabah Al Ward Sugar",
    gender: "Feminino",
    description: "Oriental Floral",
    price: 169,
    image: "/sugarK.png",
  },
   {
    id: 9,
    name: "Cassandra Rose",
    gender: "Feminino",
    description: "Floral Frutado",
    price: 127,
    image: "/cassandraK.png",
  },
   {
    id: 10,
    name: "Yara Collection",
    gender: "Feminino",
    description: "Floral Frutal Gourmand",
    price: 162.25,
    image: "/mini yaraK.png",
  },
   {
    id: 11,
    name: "My Yara Collection",
    gender: "Feminino",
    description: "Floral Frutal Gourmand",
    price: 275,
    image: "/kit yara K.png",
  },
   {
    id: 12,
    name: "24K Nude Rose",
    gender: "Feminino",
    description: "Floral",
    price: 140,
    image: "/nuderoseK.png",
  },
   {
    id: 13,
    name: "24K Pure Gold",
    gender: "Feminino",
    description: "Floral Frutal Gourmand",
    price: 140,
    image: "/puregoldK.png",
  },
   {
    id: 14,
    name: "Haramain Freya",
    gender: "Feminino",
    description: "Floral Almiscarada",
    price: 299,
    image: "/freyaK.png",
  },
  {
    id: 15,
    name: "Me",
    gender: "Masculino",
    description: "Floral Frutal Gourmand",
    price: 180,
    image: "/meK.png",
  },
   {
    id: 16,
    name: "Symphony Notte",
    gender: "Unissex",
    description: "Oriental Baunilha",
    price: 180,
    image: "/symphonyK.png",
  },
  {
    id: 17,
    name: "Amber Oud Gold Edition",
    gender: "Unissex",
    description: "Oriental Baunilha",
    price: 361.5,
    image: "/amberK.png",
  },
  {
    id: 18,
    name: "Haramain Leif",
    gender: "Unissex",
    description: "Oriental Amadeirada",
    price: 299,
    image: "/leifK.png",
  },
  {
    id: 19,
    name: "Haramain Olaf",
    gender: "Unissex",
    description: "Oriental Amadeirada Fresca",
    price: 299,
    image: "/olafK.png",
  },
];

const careProducts = [
  {
    id: 1,
    name: "Bare Vanilla",
    category: "Body Splash",
    description: "Body splash doce, cremoso e envolvente.",
    price: 100,
    image: "/vanillaK.png",
  },
  {
    id: 2,
    name: "Love Spell",
    category: "Body Splash",
    description: "Body splash floral frutado, leve e romântico.",
    price: 100,
    image: "/spellK.png",
  },
  {
    id: 3,
    name: "Midnight Bloom",
    category: "Body Splash",
    description: "Body splash floral sofisticado e marcante.",
    price: 100,
    image: "/bloomK.png",
  },
  {
    id: 5,
    name: "Creme Corporal Yara",
    category: "Creme",
    description: "Creme corporal hidratante e delicadamente perfumado.",
    price: 168,
    image: "/yaraK.png",
  },
  {
    id: 6,
    name: "Creme Corporal Asad",
    category: "Creme",
    description: "Creme corporal masculino com fragrância intensa.",
    price: 164.17,
    image: "/asadK.png",
  },
{
    id: 8,
    name: "Velvet Dream",
    category: "Creme",
    description: "Loção corporal perfumada, macia e envolvente.",
    price: 65.67,
    image: "/velvetK.png",
  },
  {
    id: 9,
    name: "Angel Dream",
    category: "Creme",
    description: "Loção corporal delicada com fragrância feminina.",
    price: 65.67,
    image: "/angelk.png",
  },
];

const extras = [
  {
    id: 1,
    name: "Cartão Personalizado",
    description: "Mensagem especial impressa para acompanhar o presente.",
    price: 10,
    image: "/cartao-presente.png",
  },
  {
    id: 2,
    name: "Rosa",
    description: "Uma opção elegante para completar o kit.",
    price: 35,
    image: "/mini-vinho.png",
  },
  {
    id: 3,
    name: "Chocolate Premium",
    description: "Chocolate selecionado em embalagem especial.",
    price: 25,
    image: "/chocolate-premium.png",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

function ChoiceCard({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`${styles.choiceCard} ${
        selected ? styles.selectedCard : ""
      }`}
      onClick={() => onSelect(item)}
    >
      <span className={styles.check}>
        <i
          className={`bi ${
            selected ? "bi-check-lg" : "bi-plus-lg"
          }`}
        />
      </span>

      <div className={styles.imageArea}>
        <img
          src={item.image}
          alt={item.name}
          onError={(event) => {
            event.currentTarget.src =
              "https://placehold.co/500x400/17130f/c9a14a?text=Produto";
          }}
        />
      </div>

      <div className={styles.cardContent}>
        <h3>{item.name}</h3>
        <p>{item.description}</p>

        <strong>
          {item.label
            ? item.label
            : item.price === 0
              ? "SEM CUSTO"
              : `+ ${formatPrice(item.price)}`}
        </strong>
      </div>
    </button>
  );
}

function SummaryProduct({ item, onRemove }) {
  return (
    <div className={styles.summaryProduct}>
      <img
        src={item.image}
        alt=""
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      <div>
        <strong>{item.name}</strong>
        <small>{formatPrice(item.price)}</small>
      </div>

      <button
        type="button"
        aria-label={`Remover ${item.name}`}
        onClick={() => onRemove(item)}
      >
        <i className="bi bi-x-lg" />
      </button>
    </div>
  );
}

export default function MonteSeuKit() {
  const [currentStep, setCurrentStep] = useState(1);

  const [selectedBox, setSelectedBox] = useState(boxes[0]);

  const [selectedPerfumes, setSelectedPerfumes] = useState([]);
  const [selectedCareProducts, setSelectedCareProducts] = useState([]);
  const [selectedExtras, setSelectedExtras] = useState([]);

  const [perfumeGender, setPerfumeGender] = useState("Feminino");
  const [careCategory, setCareCategory] = useState("Body Splash");

  const [message, setMessage] = useState("");

  const filteredPerfumes = useMemo(
    () =>
      perfumes.filter(
        (perfume) => perfume.gender === perfumeGender
      ),
    [perfumeGender]
  );

  const filteredCareProducts = useMemo(
    () =>
      careProducts.filter(
        (product) => product.category === careCategory
      ),
    [careCategory]
  );

  const toggleItem = (item, selectedItems, setSelectedItems) => {
    const alreadySelected = selectedItems.some(
      (selectedItem) => selectedItem.id === item.id
    );

    if (alreadySelected) {
      setSelectedItems(
        selectedItems.filter(
          (selectedItem) => selectedItem.id !== item.id
        )
      );
      return;
    }

    setSelectedItems([...selectedItems, item]);
  };

  const togglePerfume = (perfume) => {
    toggleItem(
      perfume,
      selectedPerfumes,
      setSelectedPerfumes
    );
  };

  const toggleCareProduct = (product) => {
    toggleItem(
      product,
      selectedCareProducts,
      setSelectedCareProducts
    );
  };

  const toggleExtra = (extra) => {
    toggleItem(extra, selectedExtras, setSelectedExtras);
  };

  const subtotal = useMemo(() => {
    const boxTotal = selectedBox?.price || 0;

    const perfumesTotal = selectedPerfumes.reduce(
      (total, perfume) => total + perfume.price,
      0
    );

    const careTotal = selectedCareProducts.reduce(
      (total, product) => total + product.price,
      0
    );

    const extrasTotal = selectedExtras.reduce(
      (total, extra) => total + extra.price,
      0
    );

    return boxTotal + perfumesTotal + careTotal + extrasTotal;
  }, [
    selectedBox,
    selectedPerfumes,
    selectedCareProducts,
    selectedExtras,
  ]);

  const totalProducts =
    selectedPerfumes.length +
    selectedCareProducts.length +
    selectedExtras.length;

  const discountPercentage =
    totalProducts >= 5
      ? 15
      : totalProducts >= 3
        ? 10
        : 0;

  const discountValue =
    subtotal * (discountPercentage / 100);

  const total = subtotal - discountValue;

  const nextStep = () => {
    if (currentStep === 1 && !selectedBox) {
      alert("Escolha uma embalagem.");
      return;
    }

    if (
      currentStep === 2 &&
      selectedPerfumes.length === 0
    ) {
      alert("Escolha pelo menos um perfume.");
      return;
    }

    if (
      currentStep === 3 &&
      selectedCareProducts.length === 0
    ) {
      alert("Escolha pelo menos um produto de cuidado.");
      return;
    }

    setCurrentStep((current) =>
      Math.min(current + 1, steps.length)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const previousStep = () => {
    setCurrentStep((current) => Math.max(current - 1, 1));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const finishOrder = () => {
    if (selectedPerfumes.length === 0) {
      alert("Escolha pelo menos um perfume.");
      return;
    }

    if (selectedCareProducts.length === 0) {
      alert("Escolha pelo menos um produto de cuidado.");
      return;
    }

    const perfumeList = selectedPerfumes
      .map(
        (perfume) =>
          `• ${perfume.name} — ${formatPrice(perfume.price)}`
      )
      .join("\n");

    const careList = selectedCareProducts
      .map(
        (product) =>
          `• ${product.name} — ${formatPrice(product.price)}`
      )
      .join("\n");

    const extraList =
      selectedExtras.length > 0
        ? selectedExtras
            .map(
              (extra) =>
                `• ${extra.name} — ${formatPrice(extra.price)}`
            )
            .join("\n")
        : "• Nenhum item adicional";

    const orderMessage = `
Olá! Gostaria de solicitar este kit personalizado:

EMBALAGEM
• ${selectedBox.name}

PERFUMES
${perfumeList}

CUIDADOS
${careList}

TOQUE FINAL
${extraList}

MENSAGEM PERSONALIZADA
${message || "Sem mensagem personalizada"}

Subtotal: ${formatPrice(subtotal)}
Desconto: ${discountPercentage}%
Total: ${formatPrice(total)}
    `.trim();

    const whatsappUrl = `https://wa.me/55SEUNUMERO?text=${encodeURIComponent(
      orderMessage
    )}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };
const addToCart = () => {
  if (selectedPerfumes.length === 0) {
    alert("Escolha pelo menos um perfume.");
    return;
  }

  if (selectedCareProducts.length === 0) {
    alert("Escolha pelo menos um produto de cuidado.");
    return;
  }

  const customKit = {
    id: `kit-personalizado-${Date.now()}`,
    name: "Kit Personalizado",
    type: "Kit personalizado",
    quantity: 1,
    price: total,
    image: selectedBox?.image || "/kit-personalizado.png",

    box: selectedBox,
    perfumes: selectedPerfumes,
    careProducts: selectedCareProducts,
    extras: selectedExtras,
    message,

    subtotal,
    discountPercentage,
    discountValue,
    total,
  };

  const savedCart = localStorage.getItem("cart");

  let cart = [];

  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);

      if (!Array.isArray(cart)) {
        cart = [];
      }
    } catch {
      cart = [];
    }
  }

  cart.push(customKit);

  localStorage.setItem("cart", JSON.stringify(cart));

  window.dispatchEvent(new Event("cartUpdated"));

  alert("Kit personalizado adicionado ao carrinho!");
};
  const renderStepContent = () => {
    if (currentStep === 1) {
      return (
        <>
          <header className={styles.sectionTitle}>
            <span>01</span>

            <div>
              <h2>A embalagem dos sonhos</h2>
              <p className={styles.sectionDescription}>
                Escolha a embalagem que será utilizada no seu kit.
              </p>
            </div>
          </header>

          <div className={styles.optionsGrid}>
            {boxes.map((box) => (
              <ChoiceCard
                key={box.id}
                item={box}
                selected={selectedBox?.id === box.id}
                onSelect={setSelectedBox}
              />
            ))}
          </div>
        </>
      );
    }

    if (currentStep === 2) {
      return (
        <>
          <header className={styles.sectionTitle}>
            <span>02</span>

            <div>
              <h2>Escolha os perfumes</h2>

              <p className={styles.sectionDescription}>
                Você pode escolher um ou vários perfumes para
                montar seu kit.
              </p>
            </div>
          </header>

          <div className={styles.productTabs}>
            {["Feminino", "Masculino", "Unissex"].map((gender) => (
              <button
                key={gender}
                type="button"
                className={
                  perfumeGender === gender
                    ? styles.activeProductTab
                    : ""
                }
                onClick={() => setPerfumeGender(gender)}
              >
                <i
  className={`bi ${
    gender === "Feminino"
      ? "bi-gender-female"
      : gender === "Masculino"
      ? "bi-gender-male"
      : "bi-stars"
  }`}
/>

                {
  gender === "Feminino"
    ? "PERFUMES FEMININOS"
    : gender === "Masculino"
    ? "PERFUMES MASCULINOS"
    : "PERFUMES UNISSEX"
}
              </button>
            ))}
          </div>

          <div className={styles.selectionCounter}>
            <span>
              {selectedPerfumes.length} perfume
              {selectedPerfumes.length !== 1 ? "s" : ""}{" "}
              selecionado
              {selectedPerfumes.length !== 1 ? "s" : ""}
            </span>

            {selectedPerfumes.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedPerfumes([])}
              >
                LIMPAR SELEÇÃO
              </button>
            )}
          </div>

          <div className={styles.optionsGrid}>
            {filteredPerfumes.map((perfume) => (
              <ChoiceCard
                key={perfume.id}
                item={perfume}
                selected={selectedPerfumes.some(
                  (item) => item.id === perfume.id
                )}
                onSelect={togglePerfume}
              />
            ))}
          </div>
        </>
      );
    }

    if (currentStep === 3) {
      return (
        <>
          <header className={styles.sectionTitle}>
            <span>03</span>

            <div>
              <h2>Adicione os cuidados</h2>

              <p className={styles.sectionDescription}>
                Você pode selecionar vários body splashes e cremes
                corporais.
              </p>
            </div>
          </header>

          <div className={styles.productTabs}>
            {["Body Splash", "Creme"].map((category) => (
              <button
                key={category}
                type="button"
                className={
                  careCategory === category
                    ? styles.activeProductTab
                    : ""
                }
                onClick={() => setCareCategory(category)}
              >
                <i
                  className={`bi ${
                    category === "Body Splash"
                      ? "bi-droplet"
                      : "bi-stars"
                  }`}
                />

                {category === "Body Splash"
                  ? "BODY SPLASHES"
                  : "CREMES CORPORAIS"}
              </button>
            ))}
          </div>

          <div className={styles.selectionCounter}>
            <span>
              {selectedCareProducts.length} produto
              {selectedCareProducts.length !== 1 ? "s" : ""}{" "}
              selecionado
              {selectedCareProducts.length !== 1 ? "s" : ""}
            </span>

            {selectedCareProducts.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCareProducts([])}
              >
                LIMPAR SELEÇÃO
              </button>
            )}
          </div>

          <div className={styles.optionsGrid}>
            {filteredCareProducts.map((product) => (
              <ChoiceCard
                key={product.id}
                item={product}
                selected={selectedCareProducts.some(
                  (item) => item.id === product.id
                )}
                onSelect={toggleCareProduct}
              />
            ))}
          </div>
        </>
      );
    }

    if (currentStep === 4) {
      return (
        <>
          <header className={styles.sectionTitle}>
            <span>04</span>

            <div>
              <h2>Escolha os toques finais</h2>

              <p className={styles.sectionDescription}>
                Esta etapa é opcional. Você pode selecionar mais de
                um item.
              </p>
            </div>
          </header>

          <div className={styles.selectionCounter}>
            <span>
              {selectedExtras.length} item
              {selectedExtras.length !== 1 ? "s" : ""} adicional
              {selectedExtras.length !== 1 ? "is" : ""}
            </span>

            {selectedExtras.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedExtras([])}
              >
                LIMPAR SELEÇÃO
              </button>
            )}
          </div>

          <div className={styles.optionsGrid}>
            {extras.map((extra) => (
              <ChoiceCard
                key={extra.id}
                item={extra}
                selected={selectedExtras.some(
                  (item) => item.id === extra.id
                )}
                onSelect={toggleExtra}
              />
            ))}
          </div>

          <label className={styles.messageArea}>
            <span>Mensagem personalizada</span>

            <textarea
              value={message}
              maxLength={180}
              placeholder="Escreva uma mensagem especial..."
              onChange={(event) =>
                setMessage(event.target.value)
              }
            />

            <small>{message.length}/180 caracteres</small>
          </label>
        </>
      );
    }

    return (
  <div className={styles.finalStep}>
    <span className={styles.finalIcon}>
      <i className="bi bi-gift" />
    </span>

    <h2>Seu kit está pronto</h2>

    <p>
      Confira todos os produtos escolhidos no resumo. Você pode
      adicionar o kit ao carrinho ou finalizar diretamente pelo
      WhatsApp.
    </p>

    <div className={styles.finalActions}>
      <button
        type="button"
        className={styles.cartButton}
        onClick={addToCart}
      >
        <i className="bi bi-cart-plus" />
        ADICIONAR AO CARRINHO
      </button>

      <button
        type="button"
        className={styles.finishButton}
        onClick={finishOrder}
      >
        <i className="bi bi-whatsapp" />
        FINALIZAR PELO WHATSAPP
      </button>
    </div>
  </div>

    );
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.eyebrow}>
            EXPERIÊNCIA PERSONALIZADA
          </span>

          <h1>
            Arte de <em>Presentear</em>
          </h1>

          <p>
            Cada escolha é uma nota na sua composição especial.
          </p>

          <div className={styles.steps}>
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                className={
                  currentStep === step.id
                    ? styles.activeStep
                    : currentStep > step.id
                      ? styles.completedStep
                      : ""
                }
                onClick={() => {
                  if (step.id <= currentStep) {
                    setCurrentStep(step.id);
                  }
                }}
              >
                <span>
                  {currentStep > step.id ? (
                    <i className="bi bi-check-lg" />
                  ) : (
                    String(step.id).padStart(2, "0")
                  )}
                </span>

                <small>{step.label}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.builder}>
        <div className="container">
          <div className={styles.builderGrid}>
            <div className={styles.mainContent}>
              {renderStepContent()}

              <div className={styles.navigation}>
                {currentStep > 1 && (
                  <button
                    type="button"
                    className={styles.backButton}
                    onClick={previousStep}
                  >
                    <i className="bi bi-arrow-left" />
                    VOLTAR
                  </button>
                )}

                {currentStep < 5 && (
                  <button
                    type="button"
                    className={styles.nextButton}
                    onClick={nextStep}
                  >
                    PRÓXIMO PASSO
                    <i className="bi bi-arrow-right" />
                  </button>
                )}
              </div>
            </div>

            <aside className={styles.summary}>
              <h2>
                Seu <em>Kit</em>
              </h2>

              <div className={styles.summaryBox}>
                <span className={styles.summaryIcon}>
                  <i className="bi bi-box-seam" />
                </span>

                <div>
                  <small>EMBALAGEM</small>
                  <strong>{selectedBox.name}</strong>
                </div>

                <em>
                  {selectedBox.price === 0
                    ? "INCLUSA"
                    : formatPrice(selectedBox.price)}
                </em>
              </div>

              <div className={styles.summaryGroup}>
                <div className={styles.summaryGroupTitle}>
                  <span>PERFUMES</span>
                  <small>{selectedPerfumes.length}</small>
                </div>

                {selectedPerfumes.length === 0 ? (
                  <p className={styles.emptySummary}>
                    Nenhum perfume selecionado.
                  </p>
                ) : (
                  selectedPerfumes.map((perfume) => (
                    <SummaryProduct
                      key={perfume.id}
                      item={perfume}
                      onRemove={togglePerfume}
                    />
                  ))
                )}
              </div>

              <div className={styles.summaryGroup}>
                <div className={styles.summaryGroupTitle}>
                  <span>CUIDADOS</span>
                  <small>{selectedCareProducts.length}</small>
                </div>

                {selectedCareProducts.length === 0 ? (
                  <p className={styles.emptySummary}>
                    Nenhum cuidado selecionado.
                  </p>
                ) : (
                  selectedCareProducts.map((product) => (
                    <SummaryProduct
                      key={product.id}
                      item={product}
                      onRemove={toggleCareProduct}
                    />
                  ))
                )}
              </div>

              {selectedExtras.length > 0 && (
                <div className={styles.summaryGroup}>
                  <div className={styles.summaryGroupTitle}>
                    <span>TOQUE FINAL</span>
                    <small>{selectedExtras.length}</small>
                  </div>

                  {selectedExtras.map((extra) => (
                    <SummaryProduct
                      key={extra.id}
                      item={extra}
                      onRemove={toggleExtra}
                    />
                  ))}
                </div>
              )}

              <div className={styles.summaryPrices}>
                <div>
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <div>
                  <span>Desconto</span>
                  <strong>
                    {discountPercentage}% —{" "}
                    {formatPrice(discountValue)}
                  </strong>
                </div>

                <div className={styles.summaryTotal}>
                  <span>Total parcial</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <p className={styles.discountNotice}>
                <i className="bi bi-info-circle" />
                Selecione 3 produtos para receber 10% de desconto ou
                5 produtos para receber 15%.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}