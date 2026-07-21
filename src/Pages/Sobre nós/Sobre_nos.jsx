import'./Sobre_nos.css';
import {
  FaShieldAlt,
  FaTruck,
  FaUndoAlt,
  FaGift,
  FaShoppingBag,
  FaWhatsapp,
} from "react-icons/fa"

function Sobre_nos (){
  const offers = [
  {
    tag: "PERFUMES ÁRABES",
    title: "Fragrâncias do Oriente",
    text: "Oud, rosa de damasco, âmbar, musk e muito mais. Notas que contam histórias milenares.",
    image: "/images/perfumes-arabes.jpg",
  },
  {
    tag: "CREMES LUXUOSOS",
    title: "Hidratação de Luxo",
    text: "Cremes corporais com ingredientes raros que nutrem, perfumam e transformam a pele.",
    image: "/images/cremes.jpg",
  },
  {
    tag: "BODY SPLASHES",
    title: "Victoria's Secret",
    text: "Os body mists e splashes originais mais amados do mundo, importados diretamente dos EUA.",
    image: "/images/victoria-secret.jpg",
  },
];
    return(
        <>
    <section className="banner1">
      <div className="overlay">
        <div className="conteudo">
          <span className="subtitulo">NOSSA HISTÓRIA</span>

          <h1>
            Uma Jornada pelo <br />
            <span className="dourado">Oriente</span> em Fragrâncias
          </h1>

          <p>
            Nascemos da paixão por fragrâncias raras e autênticas,
            trazendo o melhor do Oriente Médio diretamente para você.
          </p>

          <div className="estatisticas">
            <div>
              <h2>100%</h2>
              <span>ORIGINAIS</span>
            </div>

            <div>
              <h2></h2>
              <span></span>
            </div>

            <div>
              <h2>20+</h2>
              <span>FRAGRÂNCIAS EXCLUSIVAS</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="origem">
  <div className="origem-container">

    <div className="origem-imagens">
      <img src="/historia2.png" alt="" className="img-principal"/>

      <div className="certificado">
        <span>🏆</span>
        <div>
          <p>CERTIFICADO</p>
          <strong>100% Autêntico</strong>
        </div>
      </div>

      <img src="/historia3.png" alt="" className="img-secundaria"/>
    </div>

    <div className="origem-texto">
      <span className="subtitulo">NOSSA ORIGEM</span>

      <h2>
        Nascida do Amor pelas
        <span> Fragrâncias do Oriente</span>
      </h2>

      <p>
        A EFD Importados é especializada na venda de perfumes árabes, cremes corporais, body splashes e produtos importados de alta qualidade, oferecendo uma seleção exclusiva das marcas mais desejadas do mercado.
      </p>

      <p>
        Nosso compromisso é proporcionar sofisticação, exclusividade e excelente custo-benefício, trazendo fragrâncias marcantes que atendem aos mais diversos estilos e ocasiões. Trabalhamos com produtos 100% originais, garantindo segurança, confiança e uma experiência de compra diferenciada.
      </p>

      <p>
        Na EFD Importados, você encontra opções para todas as ocasiões, desde perfumes intensos e elegantes até fragrâncias leves e refrescantes para o dia a dia, além de cremes e hidratantes que complementam sua rotina de cuidados.
      </p>

      <div className="fundador">
        <img src="EFD_logo.png" alt="logo" />
        <div>
          <h4>EFD Importados</h4>
        </div>
      </div>

    </div>

  </div>
</section>
<section className="offers-section py-5">
      <div className="container">

        <div className="text-center mb-5">
          <div className="offers-label">
            <span></span>
            UNIVERSO DE FRAGRÂNCIAS
            <span></span>
          </div>

          <h2>
            O Que <em>Oferecemos</em>
          </h2>

          <p>
            Três universos olfativos e cosméticos que se complementam para uma
            experiência completa de luxo e bem-estar.
          </p>
        </div>

        <div className="row g-4">
          {offers.map((item, index) => (
            <div className="col-lg-4" key={index}>
              <div
                className="offer-card"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="offer-content">
                  <div className="offer-tag">
                    <span></span>
                    {item.tag}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <a href="#">
                    EXPLORAR <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    <section className="hero">

      <div className="overlay"></div>

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-9 text-center">

            <div className="subtitle">
              <span></span>
              VENHA NOS CONHECER
              <span></span>
            </div>

            <h1>
              Descubra o Mundo das
              <br />
              <span>Fragrâncias Orientais</span>
            </h1>

            <p>
              Explore nossa coleção curada de perfumes árabes,
              cremes de luxo e produtos Victoria's Secret originais.
              Uma experiência sensorial que vai além do comum.
            </p>

            <div className="hero-buttons">

              <button className="btn-gold">
    <FaShoppingBag size={13}/>
    <span>Explorar a Loja</span>
</button>

            </div>
          </div>

        </div>

      </div>

    </section>


        </>
    )
}
export default Sobre_nos