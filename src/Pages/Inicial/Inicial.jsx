import './Inicial.css'


function Inicial() {

  return (
    <>
    <section className='carrossel'>
      <div
        id="carouselExampleIndicators"
        className="carousel slide carousel_slide carousel-fade"
      >

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/carrossel1vv.png"
              className="d-block w-100"
              alt="img 1"
            />
            <div className="carousel-caption-home">

    <span className="home-tag">
        PERFUMES ÁRABES EXCLUSIVOS
    </span>

    <h1>
        A arte do
        <span>Perfume</span>
        Oriental
    </h1>

    <p>
        Descubra fragrâncias marcantes do Oriente Médio,
        body splashes icônicos e cremes luxuosos para
        transformar cada momento em uma experiência única.
    </p>

    <a href="/perfumes" className="carousel-kit-botao">
        EXPLORAR PERFUMES
        <i className="bi bi-arrow-right"></i>
    </a>

</div>
          </div>
            

          <div className="carousel-item">
  <img
    src="/monteseukit.png"
    className="d-block w-100"
    alt="Monte seu kit personalizado"
  />

  <div className="carousel-caption-kit">
    <span className="carousel-kit-etiqueta">
      PRESENTES PERSONALIZADOS
    </span>

    <h2>
      Monte seu kit
      <strong> do seu jeito</strong>
    </h2>

    <p>
      Escolha suas fragrâncias, cremes e body splashes favoritos
      e crie um presente único para cada ocasião.
    </p>

    <a href="/monteseukit" className="carousel-kit-botao">
      MONTAR MEU KIT
      <i className="bi bi-arrow-right"></i>
    </a>
  </div>
</div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >

          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>

          <span className="visually-hidden">
            Previous
          </span>

        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >

          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>

          <span className="visually-hidden">
            Next
          </span>

        </button>

      </div>
    </section>
    <section className='banner2'>
      <div>
        <div className="container text-center">
  <div className="row">
    <div className="col">
      <h3>20+</h3>
      <p>fragrâncias</p>
    </div>
    <div className="col">
      <h3>100%</h3>
      <p>autenticidade</p>
    </div>
  </div>
</div>
      </div>
    </section>
    <section className='banner3'>
      <div>
        <div className='tiituo'>
        <div class="divider">
    <span>★</span>
</div>
<div className='titulo'>
  <h3>Nossas Categorias</h3>
 <p> Uma jornada pelos aromas mais exclusivos do mundo</p>
</div>
</div>
       <div className="container text-center">
  <div className="row">
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/card1.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Perfumes Árabes</h5>
    <p className="card-text">Oud, Rose, Amber e as mais raras essências orientais.</p>
    <a href="/perfumes" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/card2.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Cremes</h5>
    <p className="card-text style={{:hover}}">Hidratação profunda com fragrâncias sofisticadas.</p>
    <a href="/cremes" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/card3.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Body Splash</h5>
    <p className="card-text">Os mais icônicos splashes e loções originais.</p>
    <a href="/bodysplash" className="btn">Explorar <i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>

      <div className="col">
      <div className="card" style={{width: '18rem'}}>
        <img src="/card4.png" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Kits</h5>
          <p className="card-text">
            Kits exclusivos para presentes inesquecíveis.
          </p>
          <a href="/kits" className="btn">
            Explorar<i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
    
  </div>
</div>
      </div>
    </section>

    <section className="banner4">
  <div className="destaques-container">
    <div className="destaques-cabecalho">
      <div className="destaques-titulo-area">
        <div className="destaques-etiqueta">
          <span className="destaques-linha"></span>
          <span>DESTAQUES</span>
        </div>

        <h2>
          Perfumes em <em>Destaque</em>
        </h2>

        <p>
          Fragrâncias selecionadas por nossos especialistas.
        </p>
      </div>

      <a href="/perfumes" className="destaques-ver-todos">
        VER TODOS OS PERFUMES
        <i className="bi bi-arrow-right"></i>
      </a>
    </div>

    <div className="destaques-grid">
      <article className="destaques-card">
        <div className="destaques-imagem">
          <img
            src="/Card2.0.1.png"
            alt="Perfume Sabah Al Ward"
          />
        </div>

        <div className="destaques-conteudo">
          <span className="destaques-marca">
            Al Wataniah
          </span>

          <h3>Sabah Al Ward</h3>

          <p className="destaques-notas">
            Morango + Jasmim + Caramelo
          </p>

          <div className="destaques-rodape">
            <strong>R$ 169,00</strong>
          </div>
        </div>
      </article>

      <article className="destaques-card">
        <div className="destaques-imagem">
          <img
            src="/Card2.0.2.png"
            alt="Perfume Atheeri"
          />
        </div>

        <div className="destaques-conteudo">
          <span className="destaques-marca">
            Lattafa
          </span>

          <h3>Atheeri</h3>

          <p className="destaques-notas">
            Flor de maracujá + Orquídea + Baunilha
          </p>

          <div className="destaques-rodape">
            <strong>R$ 419,99</strong>

          </div>
        </div>
      </article>

      <article className="destaques-card">
        <div className="destaques-imagem">
          <img
            src="/Card2.0.3.png"
            alt="Perfume Fakhar Black"
          />
        </div>

        <div className="destaques-conteudo">
          <span className="destaques-marca">
            Lattafa
          </span>

          <h3>Fakhar Black</h3>

          <p className="destaques-notas">
            Maçã + Lavanda + Cedro
          </p>

          <div className="destaques-rodape">
            <strong>R$ 219,00</strong>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

 <section className='banner5'>
  <div className='imagem'> 
    <img src="/Banner.png" alt="" /> 
    </div>

  <div className="categorias-container">


    <div className="categoria-coluna">

      <div className='destaque'>
        <div className='linha'></div>
        <span className='subtitulo'>VICTORIA'S SECRET</span>
      </div>

      <h1>Body Splashes</h1>
      <p className="descricao">
        Os aromas mais desejados do mundo
      </p>

      <div className="produto-card">
        <img src="/img1.png" alt="" />
        <div>
          <span>BODY SPLASH 250ML</span>
          <h4>Love spell</h4>
          <p>Lilás • Jasmim • Lírio do vale</p>
          <strong>R$ 100,00 </strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/img2.png" alt="" />
        <div>
          <span>BODY SPLASH 250ML</span>
          <h4>Bare vanilla</h4>
          <p>Baunilha • Orquidea • Âmbar</p>
          <strong>R$ 100,00</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/img3.png" alt="" />
        <div>
          <span>BODY SPLASH 250ML</span>
          <h4>Midnight bloom</h4>
          <p>Flor da lua • Baunilha cremosa • Praliné</p>
          <strong>R$ 100,00</strong>
        </div>
      </div>
         <a href='/bodysplash' className='ver-todos'> VER TODOS OS BODY SPLASHES → </a>

    </div>


    <div className="categoria-coluna">

      <div className='destaque'>
        <div className='linha'></div>
        <span className='subtitulo'>STELLA DUSTIN</span>
      </div>

      <h1>Cremes Corporais</h1>
      <p className="descricao">
        Luxo para sua pele, todos os dias
      </p>

      <div className="produto-card">
        <img src="/img4.png" alt="" />
        <div>
          <span>CREME 236ML</span>
          <h4>Velvet Dream</h4>
          <p>Frutas cítricas • Frutas cítricas • Florais delicadas</p>
          <strong>R$ 65,67</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/img5.png" alt="" />
        <div>
          <span>CREME 236ML</span>
          <h4>Angel Dream</h4>
          <p>Ameixa • Frésia • Camomila</p>
          <strong>R$ 65,67</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/img6.png" alt="" />
        <div>
          <span>CREME 236ML</span>
          <h4>Honey Dream</h4>
          <p>Cereja • Âmbar • Açúcar</p>
          <strong>R$ 65,67</strong>
        </div>
      </div>
        <a href='cremes' className='ver-todos'> VER TODOS OS CREMES → </a>
    </div>

  </div>

</section>

    </>
  )
}

export default Inicial