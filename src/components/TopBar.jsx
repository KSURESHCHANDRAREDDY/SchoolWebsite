export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__item">
          <span className="icon">📍</span>
          <span>Shapur Nagar, Hyderabad</span>
        </div>
        <div className="topbar__item topbar__phone">
          <span className="icon">📞</span>
          <a href="tel:+919030706928">+91 9030706928</a>
        </div>
        <div className="topbar__item">
          <span className="icon">✉️</span>
          <a href="mailto:vaishnaviolympiadschoolshapur@gmail.com">vaishnaviolympiadschoolshapur@gmail.com</a>
        </div>
        <div className="topbar__marquee">Welcome to VAISHNAVI OLYMPIAD SCHOOL</div>
      </div>
    </div>
  )
}
