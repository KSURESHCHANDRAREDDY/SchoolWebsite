import { useEffect } from 'react'

export default function Careers() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-in-up')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      <div className="page-hero">
        <img src="https://tse3.mm.bing.net/th/id/OIP.KZSQeNWrOhw5hUII1Vd39AHaEo?w=1280&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Join our team" />
        <div className="page-hero__overlay">
          <h1>Careers at VAISHNAVI OLYMPIAD SCHOOL</h1>
          <p>Inspire young minds. Grow with a passionate team.</p>
        </div>
      </div>

      <main className="page container">
        <section className="split fade-in-up">
          <div className="split__text">
            <h2>Why Join Us</h2>
            <ul>
              <li>Supportive leadership and continuous professional development.</li>
              <li>Positive, collaborative work culture with innovation at the core.</li>
              <li>Opportunities to lead clubs, events, and community initiatives.</li>
            </ul>
          </div>
          <div className="split__media">
            <img src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop" alt="Faculty collaboration" />
          </div>
        </section>

        <section className="features-grid fade-in-up">
          {[ 
            { role: 'Primary Teachers (All Subjects)' },
            { role: 'Science & Mathematics Teachers' },
            { role: 'Computer Science / ICT Teacher' },
            { role: 'Physical Education Instructor' }
          ].map((o, i) => (
            <article className="card hover-lift" key={i}>
              <h3>{o.role}</h3>
              <p>We seek passionate educators with relevant qualifications and experience.</p>
            </article>
          ))}
        </section>

        <section className="split fade-in-up">
          <div className="split__media">
            <img src="https://static.vecteezy.com/system/resources/previews/015/600/160/original/we-are-hiring-job-and-company-vacancy-offer-icon-vector.jpg" alt="Apply now" />
          </div>
          <div className="split__text">
            <h2>How to Apply</h2>
            <p>
              Send your resume to <a href="mailto:vaishnaviolympiadschoolshapur@gmail.com">vaishnaviolympiadschoolshapur@gmail.com</a> with the
              subject line “Application – [Position]”. Shortlisted candidates will be contacted.
            </p>
            <a className="btn btn--primary btn-hover-rise" href="mailto:cmrschoolmedchal@gmail.com">Apply via Email</a>
          </div>
        </section>
      </main>
    </>
  )
}
