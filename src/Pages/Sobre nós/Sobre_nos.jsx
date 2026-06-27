import'./Sobre_nos.css'

function Sobre_nos (){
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
      <img src="/perfume-principal.jpg" alt="" className="img-principal"/>

      <div className="certificado">
        <span>🏆</span>
        <div>
          <p>CERTIFICADO</p>
          <strong>100% Autêntico</strong>
        </div>
      </div>

      <img src="/oud.jpg" alt="" className="img-secundaria"/>
    </div>

    <div className="origem-texto">
      <span className="subtitulo">NOSSA ORIGEM</span>

      <h2>
        Nascida do Amor pelas
        <span> Fragrâncias do Oriente</span>
      </h2>

      <p>
        A EFD Importados nasceu da paixão por fragrâncias exclusivas...
      </p>

      <p>
        Durante meses buscamos os melhores fornecedores...
      </p>

      <p>
        Hoje somos referência em perfumes importados...
      </p>

      <div className="fundador">
        <img src="/fundador.jpg" alt="" />
        <div>
          <h4>EFD Importados</h4>
          <span>Curadoria de Fragrâncias</span>
        </div>
      </div>

    </div>

  </div>
</section>


        </>
    )
}
export default Sobre_nos