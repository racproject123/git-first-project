import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">Vigil</div>
          <p className="footer-tag">Care for eyes that don't rest.</p>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Shop</span>
          <Link to="/product">The eye cream</Link>
          <Link to="/signup">Create an account</Link>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Support</span>
          <a href="mailto:hello@vigilskincare.com">hello@vigilskincare.com</a>
          <Link to="/product#faq">Shipping & returns</Link>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Follow</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer noopener">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer noopener">TikTok</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vigil Skincare Co.</span>
      </div>
    </footer>
  )
}
