import globalStyles from './styles.js';
import Header        from './Header.jsx';
import Main          from './Main.jsx';
import Footer        from './Footer.jsx';
 
export default function App() {
  return (
    <>
      {/* ── Inject global CSS ── */}
      <style>{globalStyles}</style>
 
      <div className="vr-root">
        <Header />
        <Main />
        <Footer />
      </div>
    </>
  );
}
 