import './PageHero.css'

export default function PageHero({ titulo, subtitulo, destaque }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 data-aos="fade-up">
          {titulo}{destaque && <> <span className="pink-text">{destaque}</span></>}
        </h1>
        {subtitulo && <p data-aos="fade-up" data-aos-delay="100">{subtitulo}</p>}
      </div>
    </section>
  )
}
