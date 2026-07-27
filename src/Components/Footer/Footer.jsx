import './Footer.css'

function Footer (){
    
    return(
        <>
        <footer className="footer mt-auto py-3">
            <div class="container">
  <div class="row">
    <div class="col">
       <div className="container d-flex flex-column align-items-center">
        <div className='colu-I'></div>
        <img className="footer-img"src="/EFD_logo.png" alt="logo" />
    <p>Sua boutique de fragrâncias árabes, cremes luxuosos e produtos Victoria's Secret originais. Uma experiência sensorial única.</p>
      <div className='icons'>
      <i className="bi bi-instagram "></i> 
      <i className="bi bi-facebook"></i>
      <i class="bi bi-whatsapp"></i>
        </div>
</div>
    </div>
    <div class="col">
      <div className='navegacao'>
        <p><h4><span>Navegação</span></h4></p>
        <ul>
            <p><h5><a href="/inicial">Incial</a></h5></p>
            <p><h5><a href="/perfumes">Perfumes</a></h5></p>   
            <p><h5><a href="/bodysplash">Body Splashes</a></h5></p>        
            <p><h5><a href="/cremes">Cremes</a></h5></p>       
            <p><h5><a href="/sobre">Sobre nós</a></h5></p>
        </ul>
      </div>
    </div>
    <div className="col">
        <div className='contato'>
        <p><h4><span>Contato</span></h4></p>
        <ul>
            <p><h5><i class="bi bi-whatsapp"></i> (11) 99999-9999 </h5></p>   
            <p><h5><i class="bi bi-envelope"></i> contato@hotmail.com</h5></p>        
            <p><h5><i className="bi bi-instagram"></i> @EFD.importados</h5></p>
        </ul>
      </div>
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