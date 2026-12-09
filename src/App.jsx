import { useState, useEffect, useRef } from 'react'

const WA_NUMBER = '8801560058412'
const WA_LINK = `https://wa.me/${WA_NUMBER}`
const FB_LINK = 'https://www.facebook.com/mindpathacademy/'
const EMAIL = 'mindpathacademy.coaching@gmail.com'

const courses = [
  { name: 'ক্লাস ৬', sub: 'সকল বিষয়', fee: '১২০০' },
  { name: 'ক্লাস ৭', sub: 'সকল বিষয়', fee: '১৫০০' },
  { name: 'ক্লাস ৮', sub: 'সকল বিষয়', fee: '১৮০০' },
  { name: 'ক্লাস ৯-১০ (আর্টস ও কমার্স)', sub: 'সকল বিষয়', fee: '২১০০' },
  { name: 'ক্লাস ৯-১০ (সায়েন্স)', sub: 'সকল বিষয়', fee: '২৫০০' },
  { name: 'ইন্টার ICT', sub: 'C প্রোগ্রামিং ও প্র্যাকটিক্যাল সহ', fee: '১৫০০', star: true },
]

const batches = [
  { title: 'ব্যাচ ১', who: 'ক্লাস ৬, ৭ ও ৮', time: '৪:০০ - ৫:৩০', note: 'বিকালের ব্যাচ। সব বিষয়ের ক্লাস।' },
  { title: 'ব্যাচ ২', who: 'ক্লাস ৯-১০', time: '৫:৩০ - ৭:০০', note: 'আর্টস ও কমার্স একসাথে, সায়েন্স আলাদা গ্রুপে।' },
  { title: 'ব্যাচ ৩', who: 'ইন্টার ICT', time: '৫:৩০ - ৭:০০', note: 'সপ্তাহে ৪ দিন।' },
]

const links = [
  ['courses', 'কোর্স ও ফি'],
  ['batches', 'ব্যাচ'],
  ['ict', 'ICT'],
  ['founder', 'শিক্ষক'],
  ['join', 'ভর্তি'],
  ['contact', 'যোগাযোগ'],
]

const teachers = [
  {
    name: 'Apon Sir', full: 'Zahid Hossain Apon', img: '/images/apon.jpg',
    tags: ['ক্লাস ৬-৮ (সকল বিষয়)', 'ক্লাস ৯-১০ কমার্স'],
    edu: 'BBA (Management) শিক্ষার্থী, সরকারি কমার্স কলেজ, চট্টগ্রাম',
  },
  {
    name: 'Arman Sir', full: '', img: '/images/arman.jpg',
    tags: ['ক্লাস ৬-৮ (সকল বিষয়)', 'ক্লাস ৯-১০ বাংলা'],
    edu: 'ডিপ্লোমা ইন কম্পিউটার সায়েন্স এন্ড ইঞ্জিনিয়ারিং, চট্টগ্রাম পলিটেকনিক ইনস্টিটিউট',
  },
]

const CODE = '#include <stdio.h>\n\nint main() {\n    printf("Hello, MindPath!");\n    return 0;\n}'
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Count({ to }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    if (reduce()) { setN(to); return }
    let t
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let i = 0
      t = setInterval(() => { i++; setN(i); if (i >= to) clearInterval(t) }, 350)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(t) }
  }, [to])
  return <span ref={ref}>{n.toLocaleString('bn-BD')}</span>
}

function Terminal() {
  const [n, setN] = useState(() => (reduce() ? CODE.length : 0))
  const ref = useRef(null)
  useEffect(() => {
    let t
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      t = setInterval(() => setN((v) => {
        if (v >= CODE.length) { clearInterval(t); return v }
        return v + 1
      }), 55)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(t) }
  }, [])
  return (
    <div className="term" ref={ref} aria-label="C প্রোগ্রামের উদাহরণ">
      <div className="dots"><i /><i /><i /></div>
      <pre>{CODE.slice(0, n)}<span className="caret" /></pre>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-3.9-.6-5.5-1.5l-.4-.2-4 1 1.1-3.9-.3-.4A10.7 10.7 0 1 1 16 26.700zm5.900-8c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.2-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.100-.7l.5-.6c.2-.2.200-.3.300-.5.100-.2.100-.4 0-.6l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.100-1.200 2.800s1.200 3.300 1.400 3.500c.2.200 2.400 3.700 5.800 5.100.8.400 1.400.6 1.900.7.8.3 1.500.2 2.100.1.600-.1 1.900-.8 2.200-1.500.3-.8.300-1.400.2-1.500-.1-.2-.3-.3-.6-.4z" />
    </svg>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const els = [...document.querySelectorAll('section h2, .lead, .fee, .batch, .tcard, form, .contact-list li, .split > img, .founder h3')]
    els.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = `${(i % 4) * 80}ms` })
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('in')
      io.unobserve(e.target)
      setTimeout(() => { e.target.style.transitionDelay = '' }, 1000)
    }), { threshold: 0.15 })
    els.forEach((el) => io.observe(el))

    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id)
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach((sec) => so.observe(sec))

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); so.disconnect() }
  }, [])
  const [form, setForm] = useState({ name: '', cls: courses[0].name, phone: '' })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg = `আসসালামু আলাইকুম, আমি MindPath Academy-তে ভর্তি হতে চাই।\nনাম: ${form.name}\nক্লাস/কোর্স: ${form.cls}\nমোবাইল: ${form.phone}`
    window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  return (
    <>
      <header className={`nav${scrolled ? ' sm' : ''}`}>
        <div className="wrap">
          <a href="#top" aria-label="MindPath Academy">
            <img src="/images/logo.jpg" alt="MindPath Academy" />
          </a>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="মেনু খুলুন" aria-expanded={open}>
            {open ? '✕' : '☰'}
          </button>
          <ul className={open ? 'open' : ''} onClick={() => setOpen(false)}>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a></li>
            ))}
          </ul>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <img src="/images/classroom.jpg" alt="" />
          <div className="wrap">
            <h1>Learn Today, <em>Lead Tomorrow</em></h1>
            <p>ক্লাস ৬ থেকে ১০ এবং ইন্টার ICT। উত্তর হালিশহরে অভিজ্ঞ শিক্ষকের তত্ত্বাবধানে নিয়মিত ক্লাস ও পরীক্ষা।</p>
            <div className="row">
              <a className="btn" href="#join">ভর্তি হতে চাই</a>
              <a className="btn ghost" href="#courses">কোর্স ও ফি দেখুন</a>
            </div>
            <div className="facts">
              <div><b>৬-১০ ও ইন্টার</b>ক্লাস</div>
              <div><b><Count to={3} />টি</b>আলাদা ব্যাচ</div>
              <div><b><Count to={3} /> জন</b>শিক্ষক</div>
            </div>
          </div>
        </section>

        <section id="courses">
          <div className="wrap">
            <h2>কোর্স ও মাসিক ফি</h2>
            <p className="lead">সব ক্লাসে সকল বিষয় পড়ানো হয়। ফি মাসিক হিসেবে দেখানো হয়েছে।</p>
            <div className="fees">
              {courses.map((c) => (
                <div className={`fee${c.star ? ' star' : ''}`} key={c.name}>
                  <div>
                    <h3>{c.name}</h3>
                    <small>{c.sub}</small>
                  </div>
                  <div className="price">৳{c.fee} <span>/ মাস</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="batches" className="batches">
          <div className="wrap">
            <h2>ব্যাচের সময়সূচি</h2>
            <p className="lead">আপনার ক্লাস অনুযায়ী ব্যাচ বেছে নিন।</p>
            <div className="bgrid">
              {batches.map((b) => (
                <article className="batch" key={b.title}>
                  <h3>{b.title}</h3>
                  <strong>{b.who}</strong>
                  <div className="time">{b.time}</div>
                  <p>{b.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ict" className="ict">
          <div className="wrap split">
            <img src="/images/ict.jpg" alt="MindPath Academy-তে C প্রোগ্রামিং ক্লাস" loading="lazy" />
            <div>
              <h2>ICT-তে আমাদের বিশেষ ফোকাস</h2>
              <p>ইন্টার ICT-তে শুধু মুখস্থ নয়, হাতে-কলমে কোড করা শেখানো হয়। শিক্ষক নিজে কম্পিউটার সায়েন্সে ডিপ্লোমাধারী।</p>
              <ul>
                <li>C প্রোগ্রামিং: Variables, Data Types, Operators</li>
                <li>Control Structures ও Functions</li>
                <li>সপ্তাহে ৪ দিন ক্লাস, ৫:৩০ - ৭:০০</li>
              </ul>
              <Terminal />
              <a className="btn" href="#join">ICT ব্যাচে ভর্তি হোন</a>
            </div>
          </div>
        </section>

        <section id="founder" className="founder">
          <div className="wrap split">
            <img src="/images/sir.jpg" alt="অজয় সুশীল" loading="lazy" />
            <div>
              <h3>অজয় সুশীল</h3>
              <div className="role">প্রতিষ্ঠাতা ও প্রধান শিক্ষক</div>
              <p>ডিপ্লোমা ইন কম্পিউটার সায়েন্স, চট্টগ্রাম পলিটেকনিক ইনস্টিটিউট।</p>
              <p style={{ marginTop: 12 }}>MindPath Academy শুরু হয়েছে একটি লক্ষ্য নিয়ে: শিক্ষার্থী যেন বিষয়টা বুঝে শেখে, শুধু পরীক্ষার জন্য নয়, ভবিষ্যতের জন্যও।</p>
            </div>
          </div>
        </section>

        <section id="team" className="team">
          <div className="wrap">
            <h2>আমাদের অন্য শিক্ষকরা</h2>
            <p className="lead">ক্লাস ৬ থেকে ১০, প্রতিটি স্তরের জন্য আলাদা শিক্ষক।</p>
            <div className="tgrid">
              {teachers.map((t) => (
                <article className="tcard" key={t.name}>
                  <div className="timg"><img src={t.img} alt={t.name} loading="lazy" /></div>
                  <div className="body">
                    <h3>{t.name}</h3>
                    {t.full && <small>{t.full}</small>}
                    <div className="tags">{t.tags.map((x) => <span key={x}>{x}</span>)}</div>
                    <p>{t.edu}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="join" className="join">
          <div className="wrap split">
            <div>
              <h2>ভর্তির আবেদন</h2>
              <p className="lead">ফর্ম পূরণ করলে WhatsApp-এ আমাদের কাছে মেসেজ চলে যাবে। আমরা দ্রুত যোগাযোগ করব।</p>
            </div>
            <form onSubmit={submit}>
              <label>শিক্ষার্থীর নাম
                <input required value={form.name} onChange={set('name')} placeholder="আপনার নাম" />
              </label>
              <label>ক্লাস / কোর্স
                <select value={form.cls} onChange={set('cls')}>
                  {courses.map((c) => <option key={c.name}>{c.name}</option>)}
                </select>
              </label>
              <label>মোবাইল নম্বর
                <input required type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} placeholder="01XXXXXXXXX" />
              </label>
              <button className="btn" type="submit">WhatsApp-এ পাঠান</button>
              <p className="note">বাটনে ক্লিক করলে WhatsApp খুলবে।</p>
            </form>
          </div>
        </section>

        <section id="contact">
          <div className="wrap split">
            <div>
              <h2>যোগাযোগ</h2>
              <p className="lead">যেকোনো প্রশ্নে সরাসরি মেসেজ বা কল করুন।</p>
            </div>
            <ul className="contact-list">
              <li><b>ঠিকানা</b>উত্তর হালিশহর, চট্টগ্রাম</li>
              <li><b>WhatsApp</b><a href={WA_LINK}>01560058412</a></li>
              <li><b>ইমেইল</b><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><b>Facebook</b><a href={FB_LINK} target="_blank" rel="noreferrer">facebook.com/mindpathacademy</a></li>
              <li><a className="btn" href="https://www.google.com/maps/search/North+Halishahar+Chattogram" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>ম্যাপে দেখুন</a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} MindPath Academy. Learn to think, learn to live.</footer>

      <a className="wa" href={WA_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp-এ মেসেজ করুন">
        <WhatsAppIcon />
      </a>
    </>
  )
}
