import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Info, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParkingList from '@/components/ParkingList';
import { useLanguage } from '@/contexts/LanguageContext';
import { homeDesign } from '@/translations/homeDesign';
import { textos } from '@/home/textos';
import { DESENHOS, K } from '@/home/tracos';
import { useCenas } from '@/home/useCenas';
import '@/home/cenas.css';

const whatsappUrl = "https://wa.me/5511994077447?text=Olá!%20Eu%20vim%20pelo%20site%20da%20Dra%20Fernanda.%20Gostaria%20de%20agendar%20uma%20consulta.";
const googleReviewsUrl = "https://www.google.com/search?q=Dra+Fernanda+Kruger+Pediatra+Para%C3%ADso+avalia%C3%A7%C3%B5es";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Rua Afonso de Freitas, 59, Paraíso, São Paulo - SP, 04006-050')}`;

const clinicPhotos = [
  { src: '/images/clinic/sala-de-espera-3.webp', w: 900, h: 1350 },
  { src: '/images/clinic/consultorio-principal-2.webp', w: 900, h: 1200 },
  { src: '/images/clinic/diversao.webp', w: 800, h: 1067 },
  { src: '/images/clinic/maca.webp', w: 900, h: 1350 },
  { src: '/images/clinic/parede-consultorio.webp', w: 800, h: 1067 },
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[18px] w-[18px] flex-none">
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.3A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 23.9 11.9a11.8 11.8 0 0 0-3.5-8.4Z" />
  </svg>
);

const Desenho = ({ d, className }: { d: keyof typeof DESENHOS; className: string }) => (
  <span aria-hidden="true" className={`h-desenho ${className}`}>
    <svg viewBox="0 0 100 100"><path d={DESENHOS[d]} /></svg>
  </span>
);

// Desenhos soltos de cada fase
const soltos: (keyof typeof DESENHOS)[][] = [['balao', 'nuvem'], ['estrela', 'estrela'], ['urso', 'barco'], ['nuvem', 'nuvem']];

const Index = () => {
  const { t, language } = useLanguage();
  const d = homeDesign[language];
  const x = textos[language];
  const raiz = useRef<HTMLElement>(null);
  const janela = useRef<HTMLDialogElement>(null);
  const [foto, setFoto] = useState(0);
  useCenas(raiz, language);

  const todas = t.pages.index.reviews?.items || [];
  const reviews = x.avaliacoes.map((i) => todas[i]).filter(Boolean);
  const endereco = t.pages.index.location.address;

  return (
    <div className="min-h-screen bg-brand-paper text-brand-ink">
      <Header />

      <main ref={raiz} className="h-home">
        {/* Abertura: o K do logo se desenha atrás da Dra. Fernanda */}
        <section className="h-abre">
          <div className="h-retrato">
            <svg className="h-k" viewBox="0 0 272 300" aria-hidden="true">
              {K.map((p, i) => <path key={i} d={p} pathLength={1} />)}
            </svg>
            <Desenho d="urso" className="h-d1" />
            <Desenho d="barco" className="h-d2" />
            <Desenho d="balao" className="h-d3" />
            <Desenho d="estrela" className="h-d4" />
            <img src="/images/doctor/fer-hero-clean.webp" alt={d.hero.photoAlt} width={700} height={1025} fetchPriority="high" />
          </div>
          <div className="h-frase">
            <h1>
              <span className="h-olho">{d.hero.eyebrow}</span>
              {d.hero.phrase} <em>{d.hero.highlight}</em>
            </h1>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="h-bt">{d.hero.button}</a>
          </div>
        </section>

        <section className="h-fatos">
          <dl>
            {d.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          {t.pages.index.hero.privateOnly && <p><Info className="h-5 w-5 flex-none" /> {t.pages.index.hero.privateOnly}</p>}
        </section>

        {/* Fases: uma linha só atravessa os quatro quadros */}
        <section className="h-fases" aria-labelledby="fases">
          <h2 id="fases">{d.services.title}</h2>
          <div className="h-trilho">
            <div className="h-palco">
              <nav className="h-chips" aria-label={x.fasesRotulo}>
                {x.fases.map((f) => <button key={f.to} type="button">{f.chip}</button>)}
              </nav>
              <div className="h-mundo">
                {x.fases.map((f, i) => (
                  <article key={f.to} className={`h-quadro h-q${i + 1}`}>
                    <svg className="h-linha" aria-hidden="true"><path pathLength={1} /></svg>
                    {soltos[i].map((s, j) => <Desenho key={j} d={s} className={`h-solto h-s${j + 1}`} />)}
                    <div className="h-foto"><img src={f.foto} alt={f.alt} width={f.l} height={f.a} loading="lazy" decoding="async" /></div>
                    <div className="h-fala">
                      <span className="h-olho">{f.nome}</span>
                      <h3>{f.titulo}</h3>
                      <p>{f.texto}</p>
                      <Link to={f.to} className="h-link">{f.link} <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mil Cuidados (a linha vira curva de crescimento) e Mil Vacinas */}
        <section className="h-mil">
          <Link to="/mil-cuidados" className="h-cuidados">
            <span className="h-etiqueta">{d.services.tag}</span>
            <h3>{t.pages.index.milCuidados?.title}</h3>
            <p>{x.milCuidados.texto}</p>
            <div className="h-curva" aria-hidden="true">
              <svg viewBox="0 0 600 190" data-traco>
                <path d="M14 172C110 168 150 148 204 126S310 92 370 74 500 40 560 34" pathLength={1} data-risca />
              </svg>
              {x.milCuidados.idades.map((i) => <span key={i} data-marca>{i}</span>)}
            </div>
            <span className="h-link">{t.pages.index.milCuidados?.knowProgram} <ArrowRight className="h-4 w-4" /></span>
          </Link>
          <a href="https://www.milvacinas.com.br/" target="_blank" rel="noopener noreferrer" className="h-vacinas">
            <div className="h-gota" aria-hidden="true">
              <img src="/images/home/gota-3d.webp" alt="" width={900} height={1230} loading="lazy" />
              <img src="/images/home/coracao-3d.webp" alt="" width={560} height={490} loading="lazy" />
            </div>
            <div>
              <span className="h-olho">{d.services.who[4]}</span>
              <h3>{d.services.milVacinasTitle}</h3>
              <p>{d.services.milVacinasText}</p>
              <span className="h-link">milvacinas.com.br <ArrowUpRight className="h-4 w-4" /></span>
            </div>
          </a>
        </section>

        {/* Sobre mim */}
        <section className="h-sobre">
          <div className="h-sobre-foto">
            <span aria-hidden="true" />
            <img src="/images/doctor/fer-estetoscopio-sem-fundo.webp" alt={x.fotoAlt} width={850} height={1300} loading="lazy" decoding="async" />
          </div>
          <div>
            <h2>{t.pages.index.about.title}</h2>
            {x.sobre.map((p) => <p key={p}>{p}</p>)}
            <div className="h-tempo">
              <svg viewBox="0 0 20 600" preserveAspectRatio="none" aria-hidden="true" data-traco>
                <path d="M10 2C13 100 7 200 10 300S13 500 10 598" pathLength={1} data-risca />
              </svg>
              <ol>
                {d.about.timeline.map((i) => (
                  <li key={i.year} data-marca><b>{i.year}</b><span><strong>{i.title}</strong><small>{i.detail}</small></span></li>
                ))}
              </ol>
            </div>
            <Link to="/sobre-mim" className="h-link">{t.pages.index.about.knowMyStory} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        {/* Consultório: cada ambiente é uma casinha, como a do espaço de brincar */}
        <section className="h-casas">
          <svg width="0" height="0" aria-hidden="true" className="absolute">
            <clipPath id="h-casa" clipPathUnits="objectBoundingBox">
              <path d="M.455 .015Q.5 -.008 .545 .015L.95 .185Q1 .207 1 .25V.955Q1 1 .94 1H.06Q0 1 0 .955V.25Q0 .207 .05 .185Z" />
            </clipPath>
          </svg>
          <h2>{d.clinic.title}</h2>
          <ul>
            {clinicPhotos.map((p, i) => (
              <li key={p.src}>
                <button type="button" aria-label={`${x.ampliar}: ${d.clinic.captions[i]}`} onClick={() => { setFoto(i); janela.current?.showModal(); }}>
                  <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" data-prof="0.05" />
                </button>
                <span>{d.clinic.captions[i]}</span>
              </li>
            ))}
          </ul>
          <div className="h-centro"><Link to="/consultorio" className="h-link">{t.pages.index.clinic.knowOurSpace} <ArrowRight className="h-4 w-4" /></Link></div>
          <dialog ref={janela} className="h-janela" aria-label={d.clinic.captions[foto]} onClick={(e) => { if ((e.target as HTMLElement).tagName !== 'IMG') janela.current?.close(); }}>
            <button type="button" aria-label={x.fechar}><X size={22} /></button>
            <img src={clinicPhotos[foto].src} alt={d.clinic.captions[foto]} width={clinicPhotos[foto].w} height={clinicPhotos[foto].h} loading="lazy" />
          </dialog>
        </section>

        {/* Avaliações */}
        {reviews.length > 0 && (
          <section className="h-falas">
            <span className="h-olho">{d.reviews.eyebrow}</span>
            <h2>{t.pages.index.reviews?.title}</h2>
            <div className="h-bilhetes" tabIndex={0} role="group" aria-label={t.pages.index.reviews?.title}>
              {reviews.map((r) => (
                <figure key={r.author}>
                  <blockquote>{r.text}</blockquote>
                  <figcaption><b>{r.author}</b> · Google</figcaption>
                </figure>
              ))}
            </div>
            <div className="h-centro"><a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="h-link">{t.pages.index.reviews?.seeAllReviews} <ArrowUpRight className="h-4 w-4" /></a></div>
          </section>
        )}

        {/* Agendamento: a linha sai do metrô e termina no coração */}
        <section className="h-visita">
          <div className="h-caminho">
            <svg viewBox="0 0 800 210" aria-hidden="true" data-traco>
              <circle cx="34" cy="172" r="15" className="h-metro" />
              <path d="M50 172C130 172 150 120 220 124S310 190 400 176 520 120 600 172" pathLength={1} data-risca />
              <path d="M600 172V92L680 28 760 92V172H600" pathLength={1} data-risca />
              <path d="M680 148C652 132 640 120 640 106 640 88 668 84 680 102 692 84 720 88 720 106 720 120 708 132 680 148" pathLength={1} data-risca className="h-cor" />
            </svg>
            <p><span>{x.caminho[0]}</span><span>{x.caminho[1]}<small>{x.minutos}</small></span><span>{x.caminho[2]}</span></p>
          </div>
          <div className="h-visita-duas">
            <div>
              <h2>{t.pages.index.cta.title}</h2>
              <p>{t.pages.index.cta.description}</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="h-bt"><WhatsAppIcon /> {t.pages.index.cta.scheduleByWhatsApp}</a>
              <p className="h-fone">(11) 99407-7447</p>
            </div>
            <dl>
              <div><dt>{d.visit.address}</dt><dd>{endereco.street}<small>{endereco.city} · {endereco.zip} · {endereco.building}</small></dd></div>
              <div><dt>{d.visit.metro}</dt><dd>{d.visit.metroValue}<small>{d.visit.metroDetail}</small></dd></div>
              <div><dt>{d.visit.parking}</dt><dd><ParkingList /></dd></div>
              <div><dt>{d.visit.map}</dt><dd><a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="h-link">{d.visit.openMap} <ArrowUpRight className="h-4 w-4" /></a></dd></div>
            </dl>
          </div>
        </section>
        {/* Para quem não tem roda no mouse: avança parte por parte e, no fim, volta ao início */}
        <button type="button" className="h-passa" data-proxima={x.proxima} data-inicio={x.inicio} aria-label={x.proxima} hidden><ArrowDown size={22} /></button>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
