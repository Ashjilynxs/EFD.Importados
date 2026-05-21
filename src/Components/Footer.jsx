import './Footer.css'

function Footer (){
    
    return(
        <>
        <footer className="footer mt-auto py-3 bg-light">
            <div class="container text-center">
  <div class="row">
    <div class="col">
       <div className="container d-flex justify-content-between align-items-center">
    <span className="text-muted">© 2026 EFD Importados <br/>Todos os direitos reservados</span> 
</div>
    </div>
    <div class="col">
      <h6 className="nav-item"><a href="#" class="nav-link px-2 text-muted"><strong>Email:</strong>...</a></h6>
      <h6 className="nav-item"><a href="#" class="nav-link px-2 text-muted"><strong>Celular:</strong>...</a></h6>
    </div>
    <div className="col">
        <i className="bi bi-instagram ms-3"></i>
        <i className="bi bi-facebook ms-3"></i>
    </div>
  </div>
</div>
 
<div>
      
   
  </div>
</footer>
        </>
    )
}

export default Footer