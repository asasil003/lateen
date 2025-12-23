import ButtonIcon from './Icons/Button.png';
import LinkedinIcon from './Icons/mdi_linkedin.png';
import TwitterIcon from './Icons/prime_twitter.png';
import FacebookIcon from './Icons/ic_baseline-facebook.png';
import InstagramIcon from './Icons/mingcute_instagram-fill.png';
import Payment1 from './Images/23.png';
import Payment2 from './Images/24.png';
import Payment3 from './Images/25.png';

function Footer() {
  return (
    <footer className="site-footer mt-5 pt-5 pb-4 footer-light">
      <div className="container">
        <div className="row">
          <div className="col-6 col-md-3 mb-4">
            <h6>ABOUT US</h6>
            <ul className="list-unstyled small text-muted">
              <li>Our Story</li>
              <li>Laiteen Craft and Cares</li>
              <li>Artisan Partners</li>
              <li>Careers</li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h6>QUICK LINKS</h6>
            <ul className="list-unstyled small text-muted">
              <li>Shop All</li>
              <li>New Arrivals</li>
              <li>Gift Collections</li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h6>CUSTOMER SUPPORT</h6>
            <ul className="list-unstyled small text-muted">
              <li>FAQs</li>
              <li>Track Orders</li>
              <li>Returns & Exchanges</li>
              <li>Site Map</li>
            </ul>
          </div>
          <div className="col-12 col-md-3 mb-4">
            <h6>Sign up to Newsletter</h6>
            <div className="newsletter-input d-flex align-items-center">
              <input className="form-control form-control-sm" placeholder="Enter Email ID....." />
              <button className="btn-newsletter">
                <img src={ButtonIcon} alt="send" style={{height:18}} />
              </button>
            </div>

            <div className="social-icons mt-3">
              <img src={LinkedinIcon} alt="linkedin" style={{height:22,marginRight:10}} />
              <img src={TwitterIcon} alt="twitter" style={{height:22,marginRight:10}} />
              <img src={FacebookIcon} alt="facebook" style={{height:22,marginRight:10}} />
              <img src={InstagramIcon} alt="instagram" style={{height:22}} />
            </div>
          </div>
        </div>

        <hr />

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="we-accept small text-muted">We Accept
            <span className="payment-icons ms-3">
              <img src={Payment1} alt="payments" style={{height:22,marginRight:8}} />
              <img src={Payment2} alt="payments" style={{height:22,marginRight:8}} />
              <img src={Payment3} alt="payments" style={{height:22}} />
            </span>
          </div>
        </div>
         <div className="text-center small text-muted d-flex justify-content-center">© 2025 LAITEEN. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default Footer;