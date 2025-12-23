import ButtonIcon from './Icons/Button.png';
import HeartIcon from './Icons/Heart.png';
import LogoIcon from './Icons/Logo.png';
import CartIcon from './Icons/ShoppingCartSimple.png';
import ProfileIcon from './Icons/gg_profile.png';

function Header({ onProfileClick }) {
  return (
    <header className="container text-center my-4">
      <div className="row align-items-center">
        <div className="col-2 text-start d-none d-md-block">
          <button className="btn btn-link p-0 icon-btn"><img src={ButtonIcon} alt="search" style={{height:20}}/></button>
          <button className="btn btn-link p-0 icon-btn"><img src={HeartIcon} alt="wishlist" style={{height:20}}/></button>
        </div>
        <div className="col-12 col-md-8 text-center">
          <img src={LogoIcon} alt="Laiteen" className="logo img-fluid" style={{height:90}}/>
        </div>
        <div className="col-2 text-end d-none d-md-block">
          <button className="btn btn-link p-0 icon-btn bg-secondary m-2"><img src={CartIcon} alt="cart" style={{height:22}}/></button>
          <button className="btn btn-link p-0 icon-btn" onClick={onProfileClick}><img src={ProfileIcon} alt="profile" style={{height:22}}/></button>
        </div>
      </div>

      <nav className="mt-3">
        <ul className="nav justify-content-center">
          <li className="nav-item"><a className="nav-link link-dark active" href="#">SHOP</a></li>
          <li className="nav-item"><a className="nav-link link-dark" href="#">COLLECTIONS</a></li>
          <li className="nav-item"><a className="nav-link link-dark" href="#">NEW ARRIVALS</a></li>
          <li className="nav-item"><a className="nav-link link-dark" href="#">ABOUT</a></li>
          <li className="nav-item"><a className="nav-link link-dark" href="#">CONTACTS</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header;