import '../App.css';

const Header = () => {
    return(
        <div>
            <header className='header'>
                <div className='containerLogo'>
                    <a href="#" className='logoLink'>
                        <img src="" alt="Logo" className='logoImg'/>
                    </a>
                </div>
                <div className='navContainer'>
                    <nav className='headerNav'>
                        <ul className='navList'>
                            <li><a href="#" className="listLink">Inicio</a></li>
                            <li><a href="#" className="listLink">Catálogo</a></li>
                            <li><a href="#" className="listLink">Acerca De</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </div>
    )
}

export default Header;