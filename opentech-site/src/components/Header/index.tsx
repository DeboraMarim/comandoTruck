import React, { useState } from 'react';
import './styles/styles.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSubmenu = (menu: string) => {
    setActiveSubmenu(activeSubmenu === menu ? null : menu);
  };

  return (
    <>
      <header className="site-header">
        <div className="main-header">
          <div className="logo-header">
            <a href="/" className="before-go">
              <img 
                src="https://opentechgr.com.br/wp-content/themes/opentech-2.0/images/logo.svg" 
                alt="Logotipo" 
                width="215" 
                height="35"
              />
            </a>
          </div>
          
          <div className="main-menu">
            <nav className="nav-bar">
              <ul className="menu">
                <li 
                  className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children ${activeSubmenu === 'opentech' ? 'active' : ''}`}
                  onClick={() => toggleSubmenu('opentech')}
                >
                  <button className="menu-button" onClick={(e) => { e.preventDefault(); toggleSubmenu('opentech'); }}>
                  <span>A Comando Truck</span>
                  <i className="_mi _after dashicons dashicons-arrow-down-alt2" aria-hidden="true"></i>
                </button>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <a href="/quem-somos">Quem somos</a>
                    </li>
                    <li className="menu-item">
                      <a href="/carreiras">Carreiras</a>
                    </li>
                  </ul>
                </li>
                
                <li 
                  className={`menu-item ${activeSubmenu === 'solucoes' ? 'active' : ''}`}
                  onClick={() => toggleSubmenu('solucoes')}
                >
                                    
                  <button className="menu-button" onClick={(e) => { e.preventDefault(); toggleSubmenu('solucoes'); }}>
                    <span>Soluções</span>
                    <i className="_mi _after dashicons dashicons-arrow-down-alt2" aria-hidden="true"></i>
                  </button>
                  
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <a href="/mecanica-pesada">Mecanica Pesada</a>
                    </li>
                    <li className="menu-item">
                      <a href="/borracharia">Borracharia</a>
                    </li>
                    <li className="menu-item">
                      <a href="/chapeamento">Chapeamento e Pintura</a>
                    </li>
                    <li className="menu-item">
                      <a href="/recapagem-de-pneus">Recapagem de Pneus</a>
                    </li>
                  </ul>
                </li>
                
                <li 
                  className={`menu-item ${activeSubmenu === 'conteudos' ? 'active' : ''}`}
                  onClick={() => toggleSubmenu('conteudos')}
                >
                  <button className="menu-button" onClick={(e) => { e.preventDefault(); toggleSubmenu('conteudos'); }}>
                    <span>Conteúdos</span>
                    <i className="_mi _after dashicons dashicons-arrow-down-alt2" aria-hidden="true"></i>
                  </button>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <a href="/blog">Blog</a>
                    </li>
                    <li className="menu-item">
                      <a href="/materiais">Materiais</a>
                    </li>
                  </ul>
                </li>
                
                <li 
                  className={`menu-item ${activeSubmenu === 'consorcios' ? 'active' : ''}`}
                  onClick={() => toggleSubmenu('consorcios')}
                >
                  <button className="menu-button" onClick={(e) => { e.preventDefault(); toggleSubmenu('consorcios'); }}>
                    <span>Consórcios</span>
                    <i className="_mi _after dashicons dashicons-arrow-down-alt2" aria-hidden="true"></i>
                  </button>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <a href="/consorcio-carros">Carros</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-motos">Motos</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-casas">Casas</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-apartamentos">Apartamentos</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-caminhoes">Caminhões</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-implementos-agricolas">Implementos Agrícolas</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-areas-terra">Áreas de Terra</a>
                    </li>
                    <li className="menu-item">
                      <a href="/consorcio-propriedades-rurais">Propriedades Rurais</a>
                    </li>
                  </ul>
                </li>
                
                <li className="menu-item">
                  <a href="/cases">Cases</a>
                </li>
                
                {/* <li className="menu-item">
                  <a href="/suporte">Suporte</a>
                </li> */}
              </ul>
            </nav>
            
            <div className="btn-menu" onClick={toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            
            <div className="main-menu-btns">
              <a href="/fale-com-um-especialista" className="especialista-btn">
                <span>Fale conosco</span>
              </a>
            </div>
          </div>
        </div>
      </header>
      
      <div className="header-area"></div>
      

    </>
  );
};

export default Header;