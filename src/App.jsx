import { useEffect, useRef, useState } from 'react'
import { Logo, LogoMark } from './Logo.jsx'
import {
  PHONE_HUMAN, TEL, WA, TG, waLink,
  metrics, benefits, steps, services, gallery, cases, testimonials, faqs,
} from './data.js'

/* ---------- мелкие примитивы ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('in')),
      { threshold: 0.12 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

function TgIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.3 18.7 20c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.4 13 1.6 11.5c-1-.3-1-1 .2-1.5l19-7.3c.9-.3 1.6.2 1.1 1.6z" />
    </svg>
  )
}
function WaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3.1-1.3-5-4.4-5.2-4.6-.1-.2-1.2-1.6-1.2-3 0-1.5.7-2.2 1-2.5.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.3c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.1.1.7-.1 1.3z" />
    </svg>
  )
}
function Check({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function PrimaryCTA({ href = '#cta', children, className = '', onClick }) {
  return (
    <a href={href} onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-3.5 font-display font-bold text-forestdark shadow-glow transition hover:bg-leaflight hover:-translate-y-0.5 active:translate-y-0 ${className}`}>
      {children}
      <span className="transition group-hover:translate-x-1">→</span>
    </a>
  )
}
function TgCTA({ text, children = 'Написать в Telegram', className = '' }) {
  return (
    <a href={text ? `${TG}` : TG} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-white px-6 py-3.5 font-display font-bold text-forest transition hover:border-leaf hover:text-forestdark ${className}`}>
      <TgIcon /> {children}
    </a>
  )
}

function SectionTitle({ kicker, title, sub, light = false }) {
  return (
    <div className="reveal mx-auto mb-10 max-w-2xl text-center md:mb-14">
      {kicker && (
        <div className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] ${light ? 'bg-white/10 text-leaflight' : 'bg-forest/8 text-forest'}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> {kicker}
        </div>
      )}
      <h2 className={`font-display text-3xl font-extrabold leading-tight text-balance md:text-[42px] ${light ? 'text-white' : 'text-forestdark'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-base md:text-lg ${light ? 'text-mist/80' : 'text-forestdark/70'}`}>{sub}</p>}
    </div>
  )
}

/* ---------- блоки ---------- */

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const nav = [
    ['Как работаем', '#process'],
    ['Услуги', '#services'],
    ['Кейсы', '#cases'],
    ['Гарантии', '#guarantees'],
    ['Расчёт', '#quiz'],
  ]
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition ${solid ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" aria-label="АгроСфера — на главную"><Logo dark={!solid} /></a>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map(([t, h]) => (
            <a key={h} href={h} className={`text-sm font-semibold transition ${solid ? 'text-forestdark/75 hover:text-forest' : 'text-white/85 hover:text-white'}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={TEL} className={`hidden text-sm font-bold md:block ${solid ? 'text-forest' : 'text-white'}`}>{PHONE_HUMAN}</a>
          <a href="#cta" className="hidden rounded-lg bg-leaf px-4 py-2 text-sm font-bold text-forestdark transition hover:bg-leaflight sm:inline-block">Обсудить проект</a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Меню" className={`lg:hidden ${solid ? 'text-forest' : 'text-white'}`}>
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-forest/10 bg-white px-4 py-3 lg:hidden">
          {nav.map(([t, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5 font-semibold text-forestdark/80">{t}</a>
          ))}
          <a href={TEL} className="block py-2.5 font-bold text-forest">{PHONE_HUMAN}</a>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="./assets/hero-poster.webp">
        <source src="./assets/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-forestdark/90 via-forestdark/70 to-forest/40" />
      <div className="absolute inset-0 grid-meridian opacity-40" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-24 md:pt-32">
        <div className="max-w-2xl">
          <div className="reveal in mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-leaflight backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-leaf" />
            Скрининговая лаборатория · агрохимикаты и пестициды · вся Россия
          </div>
          <h1 className="reveal in font-display text-4xl font-extrabold leading-[1.05] text-white text-balance sm:text-5xl md:text-6xl">
            Год регистрации — <span className="text-leaflight">за один сезон</span>
          </h1>
          <p className="reveal in mt-5 max-w-xl text-lg text-mist/90 md:text-xl">
            Скрининг эффективности и безопасности вашего агрохимиката по GLP-протоколу, готовому для регистрационного досье. Отсеиваем слабое — доводим сильное до поля без потери сезона.
          </p>
          <div className="reveal in mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryCTA href="#cta" className="text-base">Получить бесплатную оценку молекулы</PrimaryCTA>
            <TgCTA className="bg-white/10 text-white border-white/25 backdrop-blur hover:bg-white/20 hover:text-white" />
          </div>
          <div className="reveal in mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mist/80">
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-leaf" /> Первичная оценка — бесплатно</span>
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-leaf" /> Гарантия воспроизводимости</span>
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-leaf" /> Работаем по GLP</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Metrics() {
  return (
    <section className="border-y border-forest/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="reveal bg-white px-4 py-7 text-center">
            <div className="font-display text-3xl font-extrabold text-forest md:text-4xl">{m.value}</div>
            <div className="mt-1 text-sm text-forestdark/60">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pain() {
  const pains = [
    'Регистрация СЗР тянется 2–4 года, а полевые испытания привязаны к сезону.',
    'Ошиблись с дозировкой или формуляцией — потеряли целый полевой год.',
    'Досье разворачивают из-за неполных и невоспроизводимых данных.',
  ]
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Проблема" title="Каждый «слепой» сезон — это минус год выручки"
          sub="Полевой цикл дорогой и медленный. Одна ошибка в дозировке или форме стоит целого года." />
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="reveal grid gap-4">
            {pains.map((p, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl border border-forest/10 bg-white p-5 shadow-soft">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </span>
                <p className="text-forestdark/80">{p}</p>
              </div>
            ))}
          </div>
          <div className="reveal overflow-hidden rounded-3xl shadow-soft">
            <img src="./assets/pain-field.webp" alt="Сухое потрескавшееся поле — образ потерянного сельскохозяйственного сезона" className="h-72 w-full object-cover md:h-96" loading="lazy" />
          </div>
        </div>

        <div className="reveal mt-12 rounded-3xl bg-forest p-8 text-center text-white md:p-12">
          <div className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-leaflight">Решение</div>
          <h3 className="mx-auto max-w-3xl font-display text-2xl font-bold leading-snug text-balance md:text-3xl">
            Скрининг до поля меняет правила
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-mist/85">
            В фитотроне и климатических камерах мы за недели отсеиваем заведомо слабые кандидатуры и формы, а сильные доводим до протокола, который примут в досье. Вы выходите в поле уже с проверенным кандидатом — и не теряете сезон.
          </p>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Выгоды" title="Что вы получаете в цифрах" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.t} className="reveal group rounded-2xl border border-forest/10 bg-mist p-6 transition hover:border-leaf hover:shadow-glow">
              <div className="font-display text-4xl font-extrabold text-forest">{b.n}</div>
              <div className="mt-2 font-display font-bold text-forestdark">{b.t}</div>
              <p className="mt-2 text-sm text-forestdark/70">{b.d}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-10 flex justify-center">
          <PrimaryCTA href="#cta">Рассчитать мой проект</PrimaryCTA>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-forestdark py-20 md:py-28">
      <div className="absolute inset-0 grid-meridian opacity-20" />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle light kicker="Как мы работаем" title="Четыре шага — от молекулы до протокола для досье" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="reveal rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
              <div className="font-display text-5xl font-extrabold text-leaf/40">{s.n}</div>
              <div className="mt-3 font-display text-lg font-bold text-white">{s.t}</div>
              <p className="mt-2 text-sm text-mist/75">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Услуги" title="Закрываем скрининговую и лабораторную часть" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.t} className="reveal flex items-start gap-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest/8 text-forest"><LogoMark className="h-7 w-7" /></span>
              <div>
                <div className="font-display font-bold text-forestdark">{s.t}</div>
                <p className="mt-1 text-sm text-forestdark/70">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Лаборатория" title="Собственная база — испытания круглый год"
          sub="Фитотроны и климатические камеры позволяют не ждать сезон и закрывать слоты по очереди заявок." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <figure key={i} className={`reveal group relative overflow-hidden rounded-2xl shadow-soft ${i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}`}>
              <img src={g.src} alt={g.alt} loading="lazy"
                className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i === 0 ? 'h-64 sm:h-full' : 'h-48'}`} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forestdark/80 to-transparent p-4 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cases() {
  return (
    <section id="cases" className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Кейсы" title="Результаты, которые экономят сезон и бюджет"
          sub="Цифры приведены как пример формата отчётности — заменяются на реальные кейсы клиента." />
        <div className="grid gap-5 md:grid-cols-3">
          {cases.map((c) => (
            <div key={c.t} className="reveal flex flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-soft">
              <span className="self-start rounded-full bg-forest/8 px-3 py-1 text-xs font-semibold text-forest">{c.tag}</span>
              <div className="mt-4 font-display text-4xl font-extrabold text-leaf">{c.metric}</div>
              <div className="mt-2 font-display text-lg font-bold text-forestdark">{c.t}</div>
              <p className="mt-2 text-sm text-forestdark/70">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-10 flex justify-center"><PrimaryCTA href="#cta">Обсудить мой случай</PrimaryCTA></div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Отзывы" title="Что говорят заказчики" sub="Обезличено по условиям NDA." />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="reveal flex flex-col rounded-2xl border border-forest/10 bg-mist p-6">
              <div className="mb-3 text-leaf" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor"><path d="M10 11H7.5C7.5 8.5 9 7 11 7V4c-4 0-7 3-7 7v7h6v-7zm10 0h-2.5c0-2.5 1.5-4 3.5-4V4c-4 0-7 3-7 7v7h6v-7z" /></svg>
              </div>
              <blockquote className="flex-1 text-forestdark/85">{t.text}</blockquote>
              <figcaption className="mt-5 border-t border-forest/10 pt-4">
                <div className="font-display font-bold text-forestdark">{t.name}</div>
                <div className="text-sm text-forestdark/60">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Guarantees() {
  const items = [
    { t: 'Воспроизводимость', d: 'Не воспроизвели заявленный результат по согласованному протоколу — повторный заход за наш счёт.' },
    { t: 'Конфиденциальность', d: 'NDA по праву РФ, изолированный доступ к вашим образцам и данным. IP остаётся вашим.' },
    { t: 'Сроки в договоре', d: 'Контрольные точки фиксируются; срыв по нашей вине — компенсация по договору.' },
  ]
  return (
    <section id="guarantees" className="relative overflow-hidden bg-forest py-20 text-white md:py-28">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-leaf/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle light kicker="Гарантии" title="Снимаем риск с вашей стороны" />
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((g) => (
            <div key={g.t} className="reveal rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf text-forestdark"><Check className="h-6 w-6" /></span>
              <div className="mt-4 font-display text-lg font-bold">{g.t}</div>
              <p className="mt-2 text-sm text-mist/80">{g.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- квиз-калькулятор ---------- */

const quizSteps = [
  { key: 'product', q: 'Тип продукта', opts: ['Гербицид', 'Фунгицид', 'Инсектицид', 'Регулятор роста', 'Другое'] },
  { key: 'goal', q: 'Что нужно проверить', opts: ['Эффективность', 'Фитотоксичность', 'Сравнить формуляции', 'Остаточные количества'] },
  { key: 'variants', q: 'Сколько вариантов', opts: ['1', '2–5', '6–12', '13–24'] },
  { key: 'urgency', q: 'Срочность', opts: ['К ближайшему сезону', 'В течение 1–2 месяцев', 'Гибко'] },
]

function Quiz() {
  const [i, setI] = useState(0)
  const [ans, setAns] = useState({})
  const [done, setDone] = useState(false)
  const [contact, setContact] = useState('')
  const [name, setName] = useState('')
  const total = quizSteps.length
  const pick = (key, val) => {
    setAns((a) => ({ ...a, [key]: val }))
    if (i < total - 1) setI(i + 1)
    else setDone(true)
  }
  const estimate = () => {
    const v = ans.variants || '1'
    if (v === '13–24') return '4–7 недель'
    if (v === '6–12') return '3–5 недель'
    if (v === '2–5') return '2–4 недели'
    return 'от 3 недель'
  }
  const send = (channel) => {
    const msg =
      `Заявка с сайта АгроСфера%0A` +
      `Имя: ${name || '—'}%0A` +
      `Контакт: ${contact || '—'}%0A` +
      `Продукт: ${ans.product || '—'}%0A` +
      `Задача: ${ans.goal || '—'}%0A` +
      `Вариантов: ${ans.variants || '—'}%0A` +
      `Срочность: ${ans.urgency || '—'}%0A` +
      `Ориентир срока: ${estimate()}`
    const url = channel === 'wa' ? waLink(decodeURIComponent(msg)) : TG
    window.open(url, '_blank', 'noopener')
  }
  const progress = done ? 100 : Math.round((i / total) * 100)

  return (
    <section id="quiz" className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle kicker="Расчёт" title="Срок и формат отчёта за 30 секунд"
          sub="Ответьте на 4 вопроса — покажем ориентир по срокам, а точную смету пришлём после бесплатной оценки." />
        <div className="reveal overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-soft">
          <div className="h-1.5 bg-forest/10"><div className="h-full bg-leaf transition-all duration-500" style={{ width: `${progress}%` }} /></div>
          <div className="p-6 md:p-10">
            {!done ? (
              <div>
                <div className="mb-1 text-sm font-semibold text-leaf">Шаг {i + 1} из {total}</div>
                <h3 className="mb-6 font-display text-2xl font-bold text-forestdark">{quizSteps[i].q}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {quizSteps[i].opts.map((o) => (
                    <button key={o} onClick={() => pick(quizSteps[i].key, o)}
                      className={`rounded-xl border px-5 py-4 text-left font-semibold transition hover:border-leaf hover:bg-leaf/5 ${ans[quizSteps[i].key] === o ? 'border-leaf bg-leaf/10 text-forest' : 'border-forest/15 text-forestdark/80'}`}>
                      {o}
                    </button>
                  ))}
                </div>
                {i > 0 && <button onClick={() => setI(i - 1)} className="mt-6 text-sm font-semibold text-forestdark/50 hover:text-forest">← Назад</button>}
              </div>
            ) : (
              <div>
                <div className="rounded-2xl bg-forest/5 p-6 text-center">
                  <div className="text-sm font-semibold text-forest">Ваш ориентир по сроку скрининга</div>
                  <div className="mt-1 font-display text-4xl font-extrabold text-forest">{estimate()}</div>
                  <div className="mt-1 text-sm text-forestdark/60">Формат отчёта — GLP-протокол под досье</div>
                </div>
                <p className="mt-6 text-center text-forestdark/70">Куда прислать точную смету и план исследования?</p>
                <div className="mt-4 grid gap-3">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя"
                    className="w-full rounded-xl border border-forest/15 px-4 py-3 outline-none focus:border-leaf" />
                  <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Телефон или @Telegram"
                    className="w-full rounded-xl border border-forest/15 px-4 py-3 outline-none focus:border-leaf" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button onClick={() => send('tg')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 font-display font-bold text-white transition hover:bg-forestdark"><TgIcon /> Отправить в Telegram</button>
                  <button onClick={() => send('wa')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-3.5 font-display font-bold text-forestdark transition hover:bg-leaflight"><WaIcon /> Отправить в WhatsApp</button>
                </div>
                <p className="mt-3 text-center text-xs text-forestdark/50">Данные под NDA. Не передаём третьим лицам.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle kicker="FAQ" title="Частые вопросы" />
        <div className="reveal divide-y divide-forest/10 overflow-hidden rounded-2xl border border-forest/10">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left">
                <span className="font-display font-bold text-forestdark">{f.q}</span>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest transition ${open === i ? 'rotate-45' : ''}`}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
              <div className={`grid overflow-hidden px-5 transition-all duration-300 ${open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
                <div className="min-h-0 text-forestdark/75">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [product, setProduct] = useState('')
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const msg = `Заявка с сайта АгроСфера%0AИмя: ${name || '—'}%0AКонтакт: ${contact || '—'}%0AПродукт: ${product || '—'}`
    window.open(`${TG}`, '_blank', 'noopener')
    setSent(true)
  }
  return (
    <section id="cta" className="relative overflow-hidden bg-forestdark py-20 text-white md:py-28">
      <video className="absolute inset-0 h-full w-full object-cover opacity-25" autoPlay muted loop playsInline poster="./assets/final-cta.webp">
        <source src="./assets/sunrise.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-forestdark/70" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <div className="reveal">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-balance md:text-5xl">
            Пришлите молекулу — вернём оценку за 2 дня. <span className="text-leaflight">Бесплатно.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-mist/85">
            Узнаете срок, цену и что именно тестировать — до любых обязательств.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={TG} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-forest transition hover:bg-mist"><TgIcon /> Telegram</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-3 font-bold text-forestdark transition hover:bg-leaflight"><WaIcon /> WhatsApp</a>
            <a href={TEL} className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 font-bold text-white transition hover:bg-white/10">{PHONE_HUMAN}</a>
          </div>
        </div>

        <div className="reveal rounded-3xl bg-white p-7 text-forestdark shadow-soft md:p-9">
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf"><Check className="h-9 w-9" /></div>
              <h3 className="font-display text-2xl font-bold">Заявка готова к отправке</h3>
              <p className="mt-2 text-forestdark/70">Мы открыли чат в Telegram — отправьте сообщение, и мы вернёмся с оценкой в течение рабочего дня.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h3 className="font-display text-xl font-bold">Получить бесплатную оценку</h3>
              <p className="mt-1 text-sm text-forestdark/60">Ответим в течение рабочего дня.</p>
              <div className="mt-5 grid gap-3">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя" className="rounded-xl border border-forest/15 px-4 py-3 outline-none focus:border-leaf" />
                <input required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Телефон или @Telegram" className="rounded-xl border border-forest/15 px-4 py-3 outline-none focus:border-leaf" />
                <input value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Тип продукта (необязательно)" className="rounded-xl border border-forest/15 px-4 py-3 outline-none focus:border-leaf" />
                <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-3.5 font-display font-bold text-forestdark transition hover:bg-leaflight">Отправить заявку →</button>
              </div>
              <p className="mt-3 text-center text-xs text-forestdark/50">Данные под NDA. Не передаём третьим лицам.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-forestdark py-14 text-mist/70">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm">Скрининговая лаборатория для ускорения испытаний при регистрации агрохимикатов и пестицидов. Вся Россия.</p>
          </div>
          <div>
            <div className="mb-3 font-display font-bold text-white">Контакты</div>
            <a href={TEL} className="block py-1 hover:text-white">{PHONE_HUMAN}</a>
            <a href={TG} target="_blank" rel="noopener noreferrer" className="block py-1 hover:text-white">Telegram</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="block py-1 hover:text-white">WhatsApp</a>
            <div className="py-1">Мессенджер MAX: {PHONE_HUMAN}</div>
          </div>
          <div>
            <div className="mb-3 font-display font-bold text-white">Разделы</div>
            <a href="#process" className="block py-1 hover:text-white">Как работаем</a>
            <a href="#services" className="block py-1 hover:text-white">Услуги</a>
            <a href="#cases" className="block py-1 hover:text-white">Кейсы</a>
            <a href="#quiz" className="block py-1 hover:text-white">Расчёт</a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm md:flex-row">
          <div>© {new Date().getFullYear()} АгроСфера. Все права защищены.</div>
          <div>
            Сайт создан компанией{' '}
            <a href="https://lendingsfera.ru" target="_blank" rel="noopener noreferrer" className="font-semibold text-leaflight hover:text-white">ЛендингСфера</a>
          </div>
        </div>
        <p className="mt-4 text-xs text-mist/40">ИНН __________ · Политика обработки персональных данных. Цифры опыта и кейсов — демонстрационные, заменяются на фактические данные.</p>
      </div>
    </footer>
  )
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-forest/10 bg-white/95 p-2.5 backdrop-blur md:hidden">
      <a href="#cta" className="flex flex-1 items-center justify-center rounded-xl bg-leaf py-3 font-display font-bold text-forestdark">Бесплатная оценка</a>
      <a href={TG} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="flex w-12 items-center justify-center rounded-xl bg-forest text-white"><TgIcon /></a>
      <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex w-12 items-center justify-center rounded-xl bg-[#25D366] text-white"><WaIcon /></a>
    </div>
  )
}

function ExitPopup() {
  const [show, setShow] = useState(false)
  const fired = useRef(false)
  useEffect(() => {
    const onLeave = (e) => {
      if (fired.current) return
      if (e.clientY <= 0 && !sessionStorage.getItem('exitShown')) {
        fired.current = true
        sessionStorage.setItem('exitShown', '1')
        setShow(true)
      }
    }
    document.addEventListener('mouseout', onLeave)
    return () => document.removeEventListener('mouseout', onLeave)
  }, [])
  if (!show) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forestdark/70 p-4" onClick={() => setShow(false)}>
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-soft" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setShow(false)} aria-label="Закрыть" className="absolute right-4 top-4 text-forestdark/40 hover:text-forestdark">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
        <LogoMark className="mx-auto h-14 w-14" />
        <h3 className="mt-4 font-display text-2xl font-bold text-forestdark">Уходите? Заберите бесплатную оценку</h3>
        <p className="mt-2 text-forestdark/70">Пришлите молекулу — за 2 дня вернём срок, цену и план тестирования. Без обязательств.</p>
        <a href={TG} target="_blank" rel="noopener noreferrer" onClick={() => setShow(false)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-3.5 font-display font-bold text-forestdark transition hover:bg-leaflight"><TgIcon /> Получить оценку в Telegram</a>
        <p className="mt-3 text-xs text-forestdark/50">Свободно слотов фитотрона на сезон: 6</p>
      </div>
    </div>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metrics />
        <Pain />
        <Benefits />
        <Process />
        <Services />
        <Gallery />
        <Cases />
        <Testimonials />
        <Guarantees />
        <Quiz />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBar />
      <ExitPopup />
      <div className="h-16 md:hidden" />
    </>
  )
}
