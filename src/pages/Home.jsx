import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-in-up')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in-view')
      })
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const slider = document.querySelector('.testi-slider')
    if (!slider) return

    const items = Array.from(slider.querySelectorAll('.testi'))
    if (items.length === 0) return

    let idx = 0 // index of first visible item
    let paused = false
    const dotsWrap = document.querySelector('.testi-dots')
    const prevBtn = document.querySelector('.testi-prev')
    const nextBtn = document.querySelector('.testi-next')

    const getPerView = () => {
      const w = window.innerWidth
      if (w < 600) return 1
      if (w < 1024) return 2
      return 3
    }

    let perView = getPerView()

    // ensure slider uses flexbox
    slider.style.display = 'flex'
    slider.style.overflow = 'hidden'
    items.forEach(el => {
      el.style.flex = `0 0 ${100 / perView}%`
    })

    const buildDots = () => {
      if (!dotsWrap) return []
      dotsWrap.innerHTML = ''
      const pages = Math.max(1, Math.ceil(items.length / perView))
      for (let i = 0; i < pages; i++) {
        const b = document.createElement('button')
        b.className = 'testi-dot'
        b.setAttribute('aria-label', `Go to set ${i + 1}`)
        b.addEventListener('click', () => {
          idx = Math.min(i * perView, items.length - perView)
          goTo(idx)
          updateDots()
        })
        dotsWrap.appendChild(b)
      }
      return Array.from(dotsWrap.querySelectorAll('.testi-dot'))
    }

    let dots = buildDots()

    const goTo = (i) => {
      const target = items[i]
      if (!target) return
      slider.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
    }

    const next = () => {
      if (paused) return
      idx = (idx + 1) % items.length
      goTo(idx)
      updateDots()
    }

    const prev = () => {
      if (paused) return
      idx = idx - 1
      if (idx < 0) idx = Math.max(0, items.length - 1)
      goTo(idx)
      updateDots()
    }

    const updateDots = () => {
      const page = Math.floor(idx / perView)
      dots.forEach((d, i) => d.classList.toggle('active', i === page))
    }

    const onResize = () => {
      const prevPer = perView
      perView = getPerView()
      items.forEach(el => {
        el.style.flex = `0 0 ${100 / perView}%`
      })
      if (perView !== prevPer) {
        dots = buildDots()
        updateDots()
        goTo(idx)
      }
    }

    const interval = setInterval(next, 5000)

    const onEnter = () => { paused = true }
    const onLeave = () => { paused = false }
    slider.addEventListener('mouseenter', onEnter)
    slider.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize)

    if (prevBtn) prevBtn.addEventListener('click', prev)
    if (nextBtn) nextBtn.addEventListener('click', next)

    // Init
    goTo(0)
    updateDots()

    return () => {
      clearInterval(interval)
      slider.removeEventListener('mouseenter', onEnter)
      slider.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      if (prevBtn) prevBtn.removeEventListener('click', prev)
      if (nextBtn) nextBtn.removeEventListener('click', next)
    }
  }, [])
  return (
    <>
      <Hero />
      <main>
        {/* 2. About Quick Intro */}
        <section className="home-section home-about container fade-in-up">
          <div className="home-about__text">
            <h2>About the School</h2>
            <p>
              VAISHNAVI OLYMPIAD SCHOOL provides high-quality education, fosters creativity, and nurtures future leaders
              with strong values and academic excellence. Our classrooms are vibrant spaces that encourage
              collaboration, curiosity, and innovation.
            </p>
            <p>
              We strive to balance academic rigor with co-curricular enrichment so that students grow into
              confident, compassionate, and responsible citizens.
            </p>
            <a className="btn btn--primary btn-hover-rise" href="/about">Read More →</a>
          </div>
          <div className="home-about__media">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDKczTAymrzq8wWFTmBL9F3mpN2HeyT4KL3g&s" alt="Students learning" />
          </div>
        </section>

        {/* 3. Vision & Mission */}
        <section className="home-section container fade-in-up">
          <div className="cards two-col">
            <div className="card hover-lift">
              <h3>Our Vision</h3>
              <p>To inspire curious minds and empower learners to shape a better tomorrow.</p>
            </div>
            <div className="card hover-lift">
              <h3>Our Mission</h3>
              <p>To provide a nurturing environment that blends academics with values, creativity,
                and 21st-century skills for holistic development.</p>
            </div>
          </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="home-section container fade-in-up">
          <h2 className="center">Why Choose Us</h2>
          <div className="cards four-col">
            <div className="card icon-card hover-pop">
              <div className="icon">👩‍🏫</div>
              <h3>Experienced Faculty</h3>
              <p>Qualified, passionate teachers who mentor every learner.</p>
            </div>
            <div className="card icon-card hover-pop">
              <div className="icon">🎓</div>
              <h3>Academic Excellence</h3>
              <p>Strong track record in academics and competitive exams.</p>
            </div>
            <div className="card icon-card hover-pop">
              <div className="icon">🏀</div>
              <h3>Sports & Activities</h3>
              <p>Diverse programs to build teamwork, fitness, and leadership.</p>
            </div>
            <div className="card icon-card hover-pop">
              <div className="icon">🚌</div>
              <h3>Safe Transport & Infra</h3>
              <p>Modern campus, smart classes, and safe bus transport.</p>
            </div>
          </div>
        </section>

        {/* 5. Campus Life / Facilities */}
        <section className="home-section container fade-in-up">
          <h2 className="center">Campus Facilities</h2>
          <div className="facilities-grid">
            {[
              { title: 'Library', img: 'https://ripsgroupjjn.org/ripsjjn/library.jpg', text: 'Reading programs and research support.' },
              { title: 'Science & Computer Labs', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgdy0CVnJ1ue9wHZAVnNFSj9lCwTZIj3kqcA&s', text: 'Hands-on experiments and coding.' },
              { title: 'Sports', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUoOei3pOZ0qU-7_fW6yGLGKgGgVCLxC8E8A&s', text: 'Indoor and outdoor courts and coaching.' },
              { title: 'Smart Classes', img: 'https://static.ambitionbox.com/api/v2/photo/bUNRVmF3Zkp0TXhQNWpncjc1NisrUT09', text: 'Interactive digital learning.' }
            ].map((f, i) => (
              <article className="facility hover-tilt" key={i}>
                <img src={f.img} alt={f.title} />
                <div className="facility__content">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

      

        {/* 7. Testimonials */}
        <section className="home-section testimonials fade-in-up">
          <div className="container">
            <h2 className="center">What Parents & Students Say</h2>
            <div className="testi-wrap">
              <button className="testi-btn testi-prev" aria-label="Previous">‹</button>
              <div className="testi-slider">
                {[ 
                  { quote: 'VAISHNAVI OLYMPIAD SCHOOL has been the best choice for my child. Excellent faculty and facilities.' },
                  { quote: 'I love the labs and sports activities! Learning is so much fun here.' },
                  { quote: 'The teachers are supportive and help us explore new ideas every day.' },
                  { quote: 'Safe campus, caring teachers, and excellent communication with parents.' }
                ].map((t, i) => (
                  <figure className="testi" key={i}>
                    <blockquote>“{t.quote}”</blockquote>
                  </figure>
                ))}
              </div>
              <button className="testi-btn testi-next" aria-label="Next">›</button>
            </div>
            <div className="testi-dots" aria-label="Testimonials pagination" />
          </div>
        </section>

        {/* 8. Admissions CTA Banner */}
        <section className="cta-banner fade-in-up">
          <div className="container cta-banner__inner">
            <div>
              <h2>Admissions Open 2025-26 – Enroll Your Child Today!</h2>
              <p>Join a community that celebrates excellence, values, and curiosity.</p>
            </div>
            <a className="btn btn--primary btn-pulse" href="/admissions">Apply Now →</a>
          </div>
        </section>
      </main>
    </>
  )
}
