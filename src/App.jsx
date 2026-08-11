import { TabBar, TopBar } from './components/AppShell.jsx'
import { ToastLayer } from './components/UI.jsx'
import Home from './screens/Home.jsx'
import Investigate from './screens/Investigate.jsx'
import Practice from './screens/Practice.jsx'
import Mission from './screens/Mission.jsx'
import Family from './screens/Family.jsx'
import Progress from './screens/Progress.jsx'
import LearnMore from './screens/LearnMore.jsx'
import { useRoute } from './lib/router.js'
import { useStore } from './lib/store.jsx'

function NotFound() {
  return (
    <section className="section shell shell--reading stack">
      <h1>That page has moved on</h1>
      <p className="lead">
        The link you followed does not lead anywhere in this app. No harm done — that is a small
        version of exactly what we practice here.
      </p>
      <div>
        <a href="#/" className="btn btn--primary">
          Back to today&rsquo;s challenge
        </a>
      </div>
    </section>
  )
}

function Screen({ route }) {
  const { segments } = route
  const [head, a, b] = segments

  switch (head) {
    case undefined:
      return <Home />
    case 'investigate':
      if (a === 'own') return <Investigate mode="own" id={b} key={`own-${b}`} />
      return a ? <Investigate mode="challenge" id={a} key={a} /> : <Home />
    case 'practice':
      return a ? <Mission id={a} key={a} /> : <Practice />
    case 'family':
      return <Family challengeId={a} key={a || 'family'} />
    case 'progress':
      return <Progress />
    case 'learn':
    case 'about':
      return <LearnMore />
    default:
      return <NotFound />
  }
}

function Footer() {
  return (
    <footer className="section--tight shell" style={{ paddingTop: 'var(--s-8)' }}>
      <hr className="divider" style={{ marginBottom: 'var(--s-6)' }} />
      <div className="row row--between row--wrap" style={{ gap: 'var(--s-4)' }}>
        <div>
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Pause Together
          </p>
          <p className="xs muted">Learn before you share.</p>
        </div>
        <p className="xs muted" style={{ maxWidth: '46ch' }}>
          A media literacy companion built around the UNESCO Media &amp; Information Literacy
          framework.
          <br />
          <span style={{ opacity: 0.7 }}>Build {__BUILD__}</span>
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const route = useRoute()
  const { toasts } = useStore()

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar path={route.path} />
      <main className="app__main" id="main" tabIndex={-1}>
        <Screen route={route} />
        <Footer />
      </main>
      <TabBar path={route.path} />
      <ToastLayer toasts={toasts} />
    </div>
  )
}
