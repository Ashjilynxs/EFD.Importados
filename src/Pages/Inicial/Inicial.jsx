import './Inicial.css'

function Inicial() {
  return (
    <>
      <div
        id="carouselExampleIndicators"
        className="carousel slide carousel_slide"
      >

        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          >
          </button>

          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          >
          </button>

          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          >
          </button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/Carrossel 1.png"
              className="d-block w-100"
              alt="img 1"
            />
          </div>

          <div className="carousel-item">
            <img
              src="/Carrossel 2.jpeg"
              className="d-block w-100"
              alt="img 2"
            />
          </div>

          <div className="carousel-item">
            <img
              src="/Carrossel 3.jpeg"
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

      <div className="texto">
        <p>
        <h4>
          Essências intensas, fragrâncias envolventes e cuidados que vão além do comum. <br />
          Cada aroma carrega personalidade, elegância e sofisticação, transformando simples <br />
          momentos em experiências inesquecíveis. Descubra perfumes árabes marcantes, body <br />
          splashes refrescantes e cremes irresistíveis que despertam sensações únicas e deixam <br />
          sua presença por onde passar.
        </h4>
        </p>
      </div>

      <div className="container text-center">
        <div className="row">

          <div className="col">
            <div className="card" style={{ width: '18rem' }}>
              <img
                src="/Card1.png"
                className="card-img-top"
                alt="Asad"
              />

              <div className="card-body">
                <h5 className="card-title">
                  Masculinos
                </h5>

                <p className="card-text">
                  
                </p>

                <a href="#" className="btn btn-primary">
                  Ver catálogo
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card" style={{ width: '18rem' }}>
              <img
                src="/Card2.png"
                className="card-img-top"
                alt="..."
              />

              <div className="card-body">
                <h5 className="card-title">
                  Femininos
                </h5>

                <p className="card-text">
                  
                </p>

                <a href="#" className="btn btn-primary">
                  Ver catálogo
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card" style={{ width: '18rem' }}>
              <img
                src="/Card3.png"
                className="card-img-top"
                alt="..."
              />

              <div className="card-body">
                <h5 className="card-title">
                  Ver catálogo
                </h5>

                <p className="card-text">
                  
                </p>

                <a href="#" className="btn btn-primary">
                  Ver catálogo
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Inicial