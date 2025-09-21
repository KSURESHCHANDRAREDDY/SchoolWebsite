import { useEffect } from 'react'

export default function Culture() {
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
        <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop" alt="Campus & Culture" />
        <div className="page-hero__overlay">
          <h1>Campus & Culture</h1>
          <p>Where learning meets joy, teamwork, and leadership.</p>
        </div>
      </div>

      <main className="page container">
        <section className="fade-in-up">
          <p>
            Our culture celebrates curiosity, healthy competition, teamwork, and empathy. A wide range of
            facilities and activities help students build confidence and lifelong friendships.
          </p>
        </section>

        <section className="facilities-grid fade-in-up">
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
        </section>

        <section className="split fade-in-up">
          <div className="split__text">
            <h2>Co-curricular Clubs</h2>
            <ul>
              <li>Art, Music, Dance, and Theatre</li>
              <li>Coding, Robotics, and STEM</li>
              <li>Eco & Social Service Clubs</li>
            </ul>
          </div>
          <div className="split__media">
            <img src="https://kautilyavidyalaya.edu.in/wp-content/uploads/2023/06/WhatsApp_Image_2023-06-06_at_15_44_15-transformed-1024x1024.png" alt="Clubs and activities" />
          </div>
        </section>

        <section className="timeline fade-in-up">
          <h2>Events & Celebrations</h2>
          <ul className="timeline-list">
            <li><strong>Annual Day:</strong> Showcasing cultural performances and achievements.</li>
            <li><strong>Sports Day:</strong> Track & field, team games, and fitness challenges.</li>
            <li><strong>Science Fair:</strong> Projects, experiments, and innovation.</li>
          </ul>
        </section>
      </main>
    </>
  )
}
