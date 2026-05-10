export default function Main() {
  return (
    <main>

      {/* ═══════════════ WE TAKE STORYTELLING SERIOUSLY ═══════════════ */}
      <section className="storytelling">
        <h2>We Take Storytelling Seriously</h2>
        <div className="storytelling-inner">
          {/* Video player */}
          <div className="video-box">
            <div className="hex-bg" />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(13,6,48,.8) 0%, rgba(45,10,100,.6) 100%)'
            }} />
            <button className="play-btn">▶</button>
          </div>

          {/* Feature list */}
          <ul className="story-list">
            {[
              { label: 'Mixed Reality',       tag: null },
              { label: 'Storytelling',         tag: null },
              { label: '360° Content',         tag: null },
              { label: 'Immersive Marketing',  tag: null },
              { label: 'Virtual Tours',        tag: null },
              { label: 'Augmented Reality',    tag: 'Coming Soon' },
              { label: 'Virtual Reality',      tag: 'Coming Soon' },
            ].map((item, i) => (
              <li key={i}>
                <span className="dot" />
                {item.label}
                {item.tag && <span className="tag">{item.tag}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════════════ BRAND LOGOS ═══════════════ */}
      <div className="brands">
        {[
          { icon: '🏗️', name: 'PROCAD'    },
          { icon: '🎨', name: 'VIBLUR'    },
          { icon: '🔷', name: 'SPARXIS'   },
          { icon: '🦉', name: 'WISE OWL'  },
          { icon: '🌊', name: 'FLOW'      },
        ].map((b, i) => (
          <div className="brand-item" key={i}>
            <span className="brand-icon">{b.icon}</span>
            {b.name}
          </div>
        ))}
      </div>

      {/* ═══════════════ TESTIMONIAL ═══════════════ */}
      <section className="testimonial">
        <div className="testimonial-inner">
          <div className="quote-mark">"</div>
          <p>
            An immersive experience that is a symbol of distance like the one we live today.
            It immediately an asset to speed up contact with potential customers remotely.
            Our team's professionalism, expertise and availability make all work more dynamic
            and proficient, a must-have for hotels and restaurants to boost sales.
          </p>
          <div className="testimonial-author">
            <div className="author-avatar">J</div>
            <div>
              <div className="author-name">João Fortes</div>
              <div className="author-role">Director Strategist — Marta da Câmara • Douro House &amp; Wine</div>
            </div>
          </div>
          <div className="testi-nav">
            <button className="testi-btn">←</button>
            <button className="testi-btn">→</button>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURES 2-COL ═══════════════ */}
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-visual purple">
            <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 8px 16px rgba(109,40,217,.3))' }}>🧩</span>
          </div>
          <h3>A Powerful Design Tool</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <button className="btn-primary">Get started</button>
        </div>

        <div className="feature-card">
          <div className="feature-visual blue">
            <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 8px 16px rgba(59,130,246,.3))' }}>🥽</span>
          </div>
          <h3>Real-time Collaboration</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <button className="btn-primary">Get started</button>
        </div>
      </section>

      {/* ═══════════════ PINK BANNER ═══════════════ */}
      <div className="banner-pink">
        <div className="banner-pink-content">
          <h2>
            Packed with features.<br />
            Everything you need<br />
            for interactive design
          </h2>
          <button className="btn-white" style={{ color: '#9c27b0', marginTop: 20 }}>
            Start Creating
          </button>
        </div>
        <div className="banner-orb" />
      </div>

      {/* ═══════════════ HELP STRIP ═══════════════ */}
      <div className="help-strip">
        <div className="help-card">
          <h4>Need Help?</h4>
          <p>
            Find your setup, log in and explore.<br />
            Our team helps you learn more.
          </p>
          <a href="#">Find support content here →</a>
        </div>

        <div className="help-card right">
          <h4>Not Ready To Create?</h4>
          <h3 style={{
            fontSize: '1.3rem', fontFamily: "'Poppins',sans-serif",
            fontWeight: 700, color: '#1a1a2e', marginBottom: 10
          }}>
            Enjoy Our Resources<br />And Let's Stay In Touch.
          </h3>
          <p style={{ marginBottom: 12 }}>Sign up and get these tips to stay</p>
          <button className="btn-primary" style={{ fontSize: '.8rem', padding: '9px 20px' }}>
            Join Now →
          </button>
        </div>
      </div>

      {/* ═══════════════ OPEN THE WORLD OF CREATIVITY ═══════════════ */}
      <section className="creativity">
        <h2>Open The World Of Creativity</h2>
        <p>
          Explore all our great selection of virtual reality, augmented reality and mixed
          reality technologies that are shaping and opening a new world.
        </p>
        <div className="creativity-sphere" />
      </section>

      {/* ═══════════════ 4 FEATURE CARDS ═══════════════ */}
      <section className="four-features">
        {[
          {
            icon: '📖',
            title: 'Tell the story',
            desc:  'We provide you a flexible tools to help you tell the story. We created the Story Block: a simple but that allows you to plan and manage all the storytelling.',
          },
          {
            icon: '🌐',
            title: 'Use interactive 3D',
            desc:  'Make your building a virtual tour, you are creating an immersive digital story. Integrate premium Customize 3D models and given extraordinary life to everything you do.',
          },
          {
            icon: '🏨',
            title: 'Sell Inside The Virtual Tour',
            desc:  'With our VR tours enables business owners to promote their product. It allows them the possibility to manage a dynamic and immersive, engaging experiences.',
          },
          {
            icon: '🎨',
            title: 'Choose Your Templates',
            desc:  'Vi Story is designed to be as intuitive and simple to use as possible. Choose our VR Story 3D free templates and given extraordinary life to everything you do.',
          },
        ].map((f, i) => (
          <div className="feat-card" key={i}>
            <div className="feat-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* ═══════════════ COMMUNITY BANNER ═══════════════ */}
      <div className="community-banner">
        <div>
          <h2>Join Our Community<br />Over 250K Users</h2>
          <p>Start your Vi Story trial, cancel anytime</p>
        </div>
        <button className="btn-white" style={{ color: '#00acc1' }}>Start Creating</button>
      </div>

      {/* ═══════════════ COMMUNITY PHOTOS ═══════════════ */}
      <section className="community-section">
        <h2>Vr Story Community</h2>
        <div className="community-photos">
          {[
            { emoji: '👩‍💼', bg: '#e8d5f5' },
            { emoji: '👥',   bg: '#d5e8f5' },
            { emoji: '💻',   bg: '#d5f5e8' },
            { emoji: '🥽',   bg: '#f5e8d5' },
          ].map((photo, i) => (
            <div
              className="community-photo"
              key={i}
              style={{ background: photo.bg, fontSize: '4rem' }}
            >
              {photo.emoji}
              <div className="overlay" />
            </div>
          ))}
        </div>
        <div className="community-nav">
          <button>←</button>
          <button>→</button>
        </div>
      </section>

      {/* ═══════════════ YOUTUBE ═══════════════ */}
      <section className="youtube-section">
        <div className="yt-text">
          <h2>Follow Us<br />On Youtube</h2>
          <p>Learn your ideas, right now and fast. Our team helps you learn more.</p>
          <button className="btn-yt">
            <span>▶</span> Subscribe Now
          </button>
        </div>

        <div className="yt-videos">
          {[
            { emoji: '🌆', bg: 'linear-gradient(135deg, #1a1a2e, #2d1080)' },
            { emoji: '🥽', bg: 'linear-gradient(135deg, #0d1b2a, #1a3c5e)' },
          ].map((v, i) => (
            <div className="yt-video-card" key={i} style={{ background: v.bg }}>
              <span style={{ fontSize: '3.5rem' }}>{v.emoji}</span>
              <div className="play-over">
                <div className="play-circle">▶</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ FINAL CTA ═══════════════ */}
      <section className="final-cta">
        <h2>Immersive Technologies Design To Help Innovate Your Business</h2>
        <p>
          Explore with us the great possibilities of virtual reality, augmented reality
          and mixed reality technologies that are changing the world as we know it.
        </p>
        <button className="btn-white" style={{ color: '#0288d1' }}>
          Start to Explore
        </button>
      </section>

    </main>
  );
}