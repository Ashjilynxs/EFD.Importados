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
            <div class="carousel-caption">
              <h3>A arte do</h3>
              <h3><strong>Perfume</strong></h3>
             <h3>Oriental</h3>
  <p>Descubra fragrâncias raras do Oriente Médio, cremes luxuosos e as icônicas loções Victoria's Secret — uma experiência sensorial inigualável.</p>
</div>
          </div>
            

          <div className="carousel-item">
            <img
              src="/carrossel2vv.png"
              className="d-block w-100"
              alt="img 2"
            />
            <div class="carousel-caption2">
              <h3>A magia do<strong> Dia dos Namorados </strong>em cada detalhe.</h3>
    <p>Surpreenda quem você ama com fragrâncias marcantes, kits apaixonantes e cuidados especiais que transformam momentos em lembranças inesquecíveis.
Uma experiência romântica criada para celebrar o amor com elegância e sofisticação.</p>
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
  <img src="/Card1.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Perfumes Árabes</h5>
    <p className="card-text">Oud, Rose, Amber e as mais raras essências orientais.</p>
    <a href="/perfumes" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/Card2.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Cremes</h5>
    <p className="card-text style={{:hover}}">Hidratação profunda com fragrâncias sofisticadas.</p>
    <a href="/cremes" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/Card3.png" className="card-img-top" alt="..."/>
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
          <a href="#" className="btn">
            Explorar<i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
    
  </div>
</div>
      </div>
    </section>

    <section className='banner4'>
      
        <div className='destaque'> 
          <div className='linha'></div>
          <span className='subtitulo'>DESTAQUES</span>
          </div> 
          <div className='topo'> 
            
           <h1>Perfumes em Destaque</h1> 
           <div className='texto-topo'>
           <p> Fragrâncias selecionadas por nossos especialistas </p> 
           
           <a href='/perfumes' className='ver-todos'> VER TODOS OS PERFUMES → </a> 
           </div>
           </div> 
           <div className="container text-center">
  <div className="row">
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/Card2.0.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title1">Lattafa</h5>
    <h5 className="card-title">Yara Elixir</h5>
    <p className="card-text">Mandarina + Patchouli + Baunilha</p>
    <div className='preco-btn'>
    <p className='preco'>R$169,00</p>
    <a href="#" className="btn"><i class="bi bi-plus-square"></i></a>
    </div>
    
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/Card2.0.1.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title1">Al Wataniah</h5>
    <h5 className="card-title">Sabah Al Ward</h5>
     <p className="card-text">Morango + Jasmim + Caramelo</p>
    <div className='preco-btn'>
    <p className='preco'>R$169,00</p>
    <a href="#" className="btn"><i class="bi bi-plus-square"></i></a>
    </div>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/Card2.0.2.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title1">Lattafa</h5>
    <h5 className="card-title">Atheeri</h5>
    <p className="card-text">Flor de maracujá + Orquídea + Baunilha</p>
    <div className='preco-btn'>
    <p className='preco'>R$419,99</p>
    <a href="#" className="btn"><i class="bi bi-plus-square"></i></a>
    </div>
  </div>
</div>
    </div>

      <div className="col">
      <div className="card" style={{width: '18rem'}}>
        <img src="/Card2.0.3.png" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title1">Lattafa</h5>
          <h5 className="card-title">Fakhar Black</h5>
          <p className="card-text">Maçã + Lavanda + Cedro</p>
    <div className='preco-btn'>
    <p className='preco'>R$219,00</p>
    <a href="#" className="btn"><i class="bi bi-plus-square"></i></a>
    </div>
        </div>
      </div>
    </div>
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