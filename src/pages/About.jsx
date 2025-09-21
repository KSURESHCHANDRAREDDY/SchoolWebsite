import { useEffect } from 'react'

export default function About() {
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
        <img src="https://static.vecteezy.com/system/resources/thumbnails/024/319/449/small_2x/abstract-comic-speed-line-diagonal-right-isolated-alpha-overlay-transparent-background-png.png" alt="About VAISHNAVI OLYMPIAD SCHOOL" />
        <div className="page-hero__overlay">
          <h1>About VAISHNAVI OLYMPIAD SCHOOL</h1>
          <p>High-quality education, values, and holistic growth.</p>
        </div>
      </div>

      <main className="page container">
        <section className="split fade-in-up">
          <div className="split__text">
            <h2>Who We Are</h2>
            <p>
              VAISHNAVI OLYMPIAD SCHOOL is committed to fostering academic excellence and holistic development.
              We blend rigorous academics with co-curricular opportunities so every learner can discover
              their strengths and thrive.
            </p>
            <p>
              Our classrooms are student-centered and activity-based to nurture curiosity, collaboration,
              and creativity.
            </p>
          </div>
          <div className="split__media">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDKczTAymrzq8wWFTmBL9F3mpN2HeyT4KL3g&s" alt="Smart learning at school" />
          </div>
        </section>

        <section className="features-grid fade-in-up">
          <article className="card hover-lift">
            <h3>Our Vision</h3>
            <p>Inspire confident, compassionate learners who shape a better tomorrow.</p>
          </article>
          <article className="card hover-lift">
            <h3>Our Mission</h3>
            <p>Blend academics with values, creativity, and 21st-century skills in a safe environment.</p>
          </article>
          <article className="card hover-lift">
            <h3>Core Values</h3>
            <p>Integrity, empathy, excellence, and lifelong learning.</p>
          </article>
        </section>
      </main>
    </>
  )
}
