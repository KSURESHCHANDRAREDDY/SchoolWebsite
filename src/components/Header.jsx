import { Link } from 'react-router-dom'
export default function Header() {
  const handleLogoClick = (e) => {
    const el = e.currentTarget
    el.classList.remove('blink')
    // Force reflow to restart animation if clicked repeatedly
    // eslint-disable-next-line no-unused-expressions
    el.offsetWidth
    el.classList.add('blink')
    // Remove the class after animation ends (safety cleanup)
    setTimeout(() => el.classList.remove('blink'), 1200)
  }
  return (
    <header className="header">
      <div className="container header__inner">
        {/* Left: Brand (Logo + Text) */}
        <div className="brand">
          <img
            className="brand__logo"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIhDmx8SC6GpBYAevuJr-AzvrWr4ymqQuJPg&s"
            alt="School Logo"
            onClick={handleLogoClick}
          />
          <div className="brand__text">
            <div className="brand__title">
              <span className="brand__cmr">VAISHNAVI</span>{' '}
              <span className="brand__school">OLYMPIAD SCHOOL</span>
            </div>
            <div className="brand__subtitle">SSC (Shapur Nagar|Hyderabad-55)</div>
          </div>
        </div>

        {/* Right: CTA Button */}
        <div className="header__right">
          <Link to="/admissions" className="btn btn--primary btn--admission">
            📄 Admission 2025-26
          </Link>
        </div>
      </div>
    </header>
  )
}

