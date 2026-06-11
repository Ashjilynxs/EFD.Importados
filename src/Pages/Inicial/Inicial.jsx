import './Inicial.css'
import { useEffect } from 'react'

function Inicial() {
  useEffect(() => {

        const slides = document.querySelectorAll('.slide');

        let index = 0;

        setInterval(() => {

            slides[index].classList.remove('active');

            index = (index + 1) % slides.length;

            slides[index].classList.add('active');

        }, 3000);

    }, []);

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

          <div className="carousel-item">
            <img
              src="/carrossel1v.png"
              className="d-block w-100"
              alt="img 3"
            />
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
    <a href="#" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/card2.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Cremes</h5>
    <p className="card-text style={{:hover}}">Hidratação profunda com fragrâncias sofisticadas.</p>
    <a href="#" className="btn">Explorar<i class="bi bi-arrow-right"></i></a>
  </div>
</div>
    </div>
    <div className="col">
      <div className="card" style={{width: '18rem'}}>
  <img src="/card3.png" className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Body Splash</h5>
    <p className="card-text">Os mais icônicos splashes e loções originais.</p>
    <a href="#" className="btn">Explorar <i class="bi bi-arrow-right"></i></a>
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
           
           <a href='#' className='ver-todos'> VER TODOS OS PERFUMES → </a> 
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

    {/* BODY SPLASHES */}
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
        <img src="/bombshell.png" alt="" />
        <div>
          <span>BODY MIST 250ML</span>
          <h4>Bombshell</h4>
          <p>Peônia • Maracujá • Musk</p>
          <strong>R$ 149</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/pure-seduction.png" alt="" />
        <div>
          <span>BODY MIST 250ML</span>
          <h4>Pure Seduction</h4>
          <p>Ameixa • Frésia • Musk</p>
          <strong>R$ 149</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/love-spell.png" alt="" />
        <div>
          <span>BODY MIST 250ML</span>
          <h4>Love Spell</h4>
          <p>Cereja • Pêssego • Jasmim</p>
          <strong>R$ 149</strong>
        </div>
      </div>

    </div>

    {/* CREMES */}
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
        <img src="/creme1.png" alt="" />
        <div>
          <span>CREME 200ML</span>
          <h4>Oud Velvet Cream</h4>
          <p>Oud • Baunilha • Karité</p>
          <strong>R$ 189</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/creme2.png" alt="" />
        <div>
          <span>LOÇÃO 236ML</span>
          <h4>VS Bare Vanilla</h4>
          <p>Baunilha • Sândalo • Musk</p>
          <strong>R$ 159</strong>
        </div>
      </div>

      <div className="produto-card">
        <img src="/creme3.png" alt="" />
        <div>
          <span>CREME 150ML</span>
          <h4>Rose Gold Butter</h4>
          <p>Rosa • Ouro • Argan</p>
          <strong>R$ 219</strong>
        </div>
      </div>

    </div>

  </div>

</section>
    
    </>
  )
}

export default Inicial