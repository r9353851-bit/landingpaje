const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; }

  .vr-root {
    font-family: 'Nunito', sans-serif;
    color: #1a1a2e;
    overflow-x: hidden;
  }

  /* ───── SHARED BUTTONS ───── */
  .btn-primary {
    background: linear-gradient(135deg, #e040fb, #ff1744);
    color: #fff; border: none; border-radius: 50px;
    padding: 10px 22px; font-size: .85rem; font-weight: 700;
    cursor: pointer; transition: opacity .2s;
    font-family: 'Nunito', sans-serif;
  }
  .btn-primary:hover { opacity: .85; }

  .btn-white {
    background: #fff; border: none; border-radius: 50px;
    padding: 13px 28px; font-size: .9rem; font-weight: 700;
    cursor: pointer; transition: opacity .2s;
    font-family: 'Nunito', sans-serif;
  }
  .btn-white:hover { opacity: .9; }

  /* ───── HEADER ───── */
  .nav {
    position: absolute; top: 0; left: 0; right: 0; z-index: 50;
    display: flex; align-items: center; justify-content: space-between;
    padding: 22px 60px;
  }
  .nav-logo { color: #fff; font-weight: 800; font-size: 1.25rem; letter-spacing: .5px; }
  .nav-logo span { color: #e040fb; }
  .nav-links { display: flex; gap: 28px; }
  .nav-links a {
    color: rgba(255,255,255,.85); font-size: .9rem; font-weight: 600;
    text-decoration: none; transition: color .2s;
  }
  .nav-links a:hover { color: #fff; }
  .nav-right { display: flex; align-items: center; gap: 14px; }
  .btn-login {
    color: #fff; background: transparent; border: none;
    font-size: .9rem; font-weight: 600; cursor: pointer;
    font-family: 'Nunito', sans-serif;
  }

  /* ───── HERO ───── */
  .hero {
    background: linear-gradient(135deg, #0d0630 0%, #1a0a5e 30%, #3a1080 60%, #6b2fa0 85%, #9c4dcc 100%);
    min-height: 680px; position: relative;
    display: flex; align-items: center;
    padding: 110px 60px 60px; overflow: hidden;
  }
  .hero::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 70% 50%, rgba(224,64,251,.25) 0%, transparent 60%);
  }
  .hero-content { position: relative; z-index: 2; max-width: 480px; }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.2);
    border-radius: 50px; padding: 6px 16px; margin-bottom: 24px;
    color: rgba(255,255,255,.9); font-size: .8rem; font-weight: 600;
  }
  .hero h1 {
    font-family: 'Poppins', sans-serif;
    font-size: 3.2rem; font-weight: 800; color: #fff;
    line-height: 1.15; margin-bottom: 18px;
  }
  .hero h1 span { color: #e040fb; }
  .hero p {
    color: rgba(255,255,255,.7); font-size: .95rem;
    line-height: 1.7; margin-bottom: 32px; max-width: 380px;
  }
  .hero-btns { display: flex; gap: 14px; }
  .btn-outline-white {
    background: transparent; color: #fff;
    border: 2px solid rgba(255,255,255,.5);
    border-radius: 50px; padding: 11px 26px;
    font-size: .9rem; font-weight: 700; cursor: pointer;
    transition: all .2s; font-family: 'Nunito', sans-serif;
  }
  .btn-outline-white:hover { border-color: #fff; }
  .hero-visual {
    position: absolute; right: 60px; bottom: 0; z-index: 2;
    width: 420px; height: 480px;
    display: flex; align-items: flex-end; justify-content: center;
  }
  .hero-char {
    width: 340px; height: 420px;
    background: linear-gradient(160deg, #c084fc 0%, #8b5cf6 40%, #6d28d9 100%);
    border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
    position: relative;
    box-shadow: 0 30px 80px rgba(109,40,217,.5);
    display: flex; align-items: center; justify-content: center;
    font-size: 8rem;
  }
  .float-orb {
    position: absolute; border-radius: 50%;
    animation: floatAnim 3s ease-in-out infinite;
  }
  .float-orb.planet {
    width: 70px; height: 70px; top: 80px; right: 160px;
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    box-shadow: 0 8px 30px rgba(251,191,36,.4); animation-delay: .5s;
    display: flex; align-items: center; justify-content: center; font-size: 2rem;
  }
  .float-orb.check {
    width: 55px; height: 55px; top: 160px; right: 60px;
    background: linear-gradient(135deg, #10b981, #059669);
    box-shadow: 0 8px 30px rgba(16,185,129,.4);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem; color: #fff; font-weight: 900;
  }
  .float-orb.star {
    width: 45px; height: 45px; top: 300px; right: 50px;
    background: linear-gradient(135deg, #e040fb, #9c27b0);
    box-shadow: 0 8px 30px rgba(224,64,251,.4);
    display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
  }
  @keyframes floatAnim {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-14px); }
  }
  .geo-shape {
    position: absolute; border-radius: 50%;
    background: rgba(255,255,255,.04); pointer-events: none;
  }

  /* ───── MAIN — STORYTELLING ───── */
  .storytelling { background: #fff; padding: 80px 60px; }
  .storytelling h2 {
    font-family: 'Poppins', sans-serif; font-size: 2rem;
    font-weight: 700; margin-bottom: 40px; color: #1a1a2e;
  }
  .storytelling-inner { display: grid; grid-template-columns: 1.4fr 1fr; gap: 50px; align-items: center; }
  .video-box {
    border-radius: 16px; overflow: hidden; background: #1a1a2e;
    aspect-ratio: 16/9; position: relative;
    display: flex; align-items: center; justify-content: center;
  }
  .hex-bg {
    position: absolute; inset: 0;
    background-image:
      repeating-linear-gradient(60deg,  rgba(255,255,255,.03) 0, rgba(255,255,255,.03) 1px, transparent 0, transparent 50%),
      repeating-linear-gradient(120deg, rgba(255,255,255,.03) 0, rgba(255,255,255,.03) 1px, transparent 0, transparent 50%);
    background-size: 40px 40px; opacity: .8;
  }
  .play-btn {
    width: 64px; height: 64px; border-radius: 50%;
    background: rgba(224,64,251,.9); border: none;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; position: relative; z-index: 2;
    box-shadow: 0 0 0 14px rgba(224,64,251,.2);
    font-size: 1.4rem; color: #fff; transition: transform .2s;
  }
  .play-btn:hover { transform: scale(1.08); }
  .story-list { list-style: none; }
  .story-list li {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,.06);
    font-weight: 600; font-size: .95rem; color: #4a4a6a;
    cursor: pointer; transition: color .2s;
  }
  .story-list li:hover { color: #6b2fa0; }
  .story-list li .dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: linear-gradient(135deg, #e040fb, #6d28d9); flex-shrink: 0;
  }
  .story-list li .tag {
    margin-left: auto; font-size: .7rem; font-weight: 700;
    padding: 2px 8px; border-radius: 50px;
    background: rgba(109,40,217,.1); color: #6d28d9;
  }

  /* ───── BRANDS ───── */
  .brands {
    background: #f9f9ff; padding: 36px 60px;
    display: flex; align-items: center; justify-content: center;
    gap: 60px; flex-wrap: wrap;
  }
  .brand-item {
    color: #aaa; font-weight: 800; font-size: 1rem; letter-spacing: 1px;
    text-transform: uppercase; transition: color .2s; cursor: pointer;
    display: flex; align-items: center; gap: 6px;
  }
  .brand-item:hover { color: #6b2fa0; }
  .brand-icon { font-size: 1.4rem; }

  /* ───── TESTIMONIAL ───── */
  .testimonial {
    background: linear-gradient(135deg, #0d0630 0%, #1a0a5e 50%, #2d1080 100%);
    padding: 80px 60px; position: relative; overflow: hidden;
  }
  .testimonial::before {
    content: ''; position: absolute; top: -80px; right: -80px;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(224,64,251,.15) 0%, transparent 70%);
  }
  .testimonial-inner { max-width: 700px; margin: 0 auto; position: relative; z-index: 2; }
  .quote-mark { font-size: 5rem; color: #e040fb; line-height: .8; margin-bottom: 10px; font-family: Georgia, serif; }
  .testimonial p { color: rgba(255,255,255,.8); font-size: 1.05rem; line-height: 1.8; margin-bottom: 28px; }
  .testimonial-author { display: flex; align-items: center; gap: 14px; }
  .author-avatar {
    width: 52px; height: 52px; border-radius: 50%;
    background: linear-gradient(135deg, #e040fb, #6d28d9);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem; font-weight: 800; color: #fff;
  }
  .author-name { color: #fff; font-weight: 700; font-size: 1rem; }
  .author-role { color: rgba(255,255,255,.5); font-size: .8rem; margin-top: 2px; }
  .testi-nav { display: flex; gap: 10px; margin-top: 30px; }
  .testi-btn {
    width: 38px; height: 38px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,.3); background: transparent;
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; transition: all .2s; font-family: 'Nunito', sans-serif;
  }
  .testi-btn:hover { background: #e040fb; border-color: #e040fb; }

  /* ───── FEATURES 2-COL ───── */
  .features-grid { background: #fff; padding: 80px 60px; display: grid; grid-template-columns: 1fr 1fr; gap: 50px; }
  .feature-card h3 { font-family: 'Poppins', sans-serif; font-size: 1.5rem; font-weight: 700; margin-bottom: 14px; color: #1a1a2e; }
  .feature-card p { color: #6a6a8a; font-size: .9rem; line-height: 1.7; margin-bottom: 20px; }
  .feature-visual {
    height: 180px; border-radius: 14px; margin-bottom: 22px;
    display: flex; align-items: center; justify-content: center;
    font-size: 5rem; position: relative; overflow: hidden;
  }
  .feature-visual.purple { background: linear-gradient(135deg, #ede9fe, #ddd6fe); }
  .feature-visual.blue   { background: linear-gradient(135deg, #eff6ff, #dbeafe); }

  /* ───── BANNER PINK ───── */
  .banner-pink {
    background: linear-gradient(135deg, #9c27b0, #e040fb, #ff4081);
    padding: 60px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 30px; flex-wrap: wrap;
  }
  .banner-pink-content h2 { color: #fff; font-family: 'Poppins', sans-serif; font-size: 1.9rem; font-weight: 800; margin-bottom: 8px; }
  .banner-orb {
    width: 140px; height: 140px; border-radius: 50%; flex-shrink: 0;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,.5) 0%, rgba(200,180,255,.3) 40%, rgba(150,100,255,.2) 100%);
    box-shadow: inset -10px -10px 30px rgba(0,0,0,.2), 0 20px 60px rgba(0,0,0,.2);
    position: relative; overflow: hidden;
  }
  .banner-orb::after {
    content: ''; position: absolute; top: 15%; left: 15%;
    width: 30%; height: 30%; border-radius: 50%; background: rgba(255,255,255,.6);
  }

  /* ───── HELP STRIP ───── */
  .help-strip {
    background: #fff; padding: 40px 60px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
    border-bottom: 1px solid rgba(0,0,0,.06);
  }
  .help-card h4 { font-weight: 700; font-size: 1rem; color: #1a1a2e; margin-bottom: 6px; }
  .help-card p  { color: #888; font-size: .85rem; line-height: 1.6; margin-bottom: 12px; }
  .help-card a  { color: #e040fb; font-size: .85rem; font-weight: 600; text-decoration: none; }
  .help-card.right { border-left: 3px solid #e040fb; padding-left: 24px; }
  .help-card.right h4 { color: #e040fb; }

  /* ───── CREATIVITY ───── */
  .creativity { background: #fff; padding: 80px 60px; text-align: center; }
  .creativity h2 { font-family: 'Poppins', sans-serif; font-size: 2rem; font-weight: 700; color: #1a1a2e; margin-bottom: 12px; }
  .creativity > p { color: #888; font-size: .9rem; max-width: 500px; margin: 0 auto 50px; }
  .creativity-sphere {
    width: 220px; height: 220px; border-radius: 50%; margin: 0 auto;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, #c084fc 30%, #7c3aed 60%, #4c1d95 100%);
    box-shadow: 0 30px 80px rgba(109,40,217,.35), inset -15px -15px 40px rgba(0,0,0,.15);
    position: relative; overflow: hidden;
  }
  .creativity-sphere::before {
    content: ''; position: absolute;
    top: 18%; left: 20%; width: 35%; height: 25%;
    border-radius: 50%; background: rgba(255,255,255,.55);
  }
  .creativity-sphere::after {
    content: ''; position: absolute; inset: 0; border-radius: 50%;
    background-image: repeating-conic-gradient(rgba(255,255,255,.08) 0deg, transparent 5deg, transparent 30deg, rgba(255,255,255,.08) 35deg);
  }

  /* ───── 4 FEATURE CARDS ───── */
  .four-features {
    background: linear-gradient(135deg, #0d0630 0%, #1a0a5e 100%);
    padding: 70px 60px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
  }
  .feat-card {
    padding: 40px; border: 1px solid rgba(255,255,255,.07);
    transition: background .3s;
  }
  .feat-card:hover { background: rgba(255,255,255,.04); }
  .feat-icon {
    width: 48px; height: 48px; border-radius: 12px;
    background: linear-gradient(135deg, #e040fb, #6d28d9);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem; margin-bottom: 18px;
  }
  .feat-card h3 { color: #fff; font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 1.1rem; margin-bottom: 12px; }
  .feat-card p  { color: rgba(255,255,255,.55); font-size: .85rem; line-height: 1.7; }

  /* ───── COMMUNITY BANNER ───── */
  .community-banner {
    background: linear-gradient(90deg, #00bcd4, #26c6da, #00acc1);
    padding: 60px;
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;
  }
  .community-banner h2 { color: #fff; font-family: 'Poppins', sans-serif; font-size: 2rem; font-weight: 800; margin-bottom: 6px; }
  .community-banner p { color: rgba(255,255,255,.8); font-size: .9rem; }

  /* ───── COMMUNITY SECTION ───── */
  .community-section { background: #fff; padding: 70px 60px; }
  .community-section h2 { font-family: 'Poppins', sans-serif; font-size: 1.8rem; font-weight: 700; color: #1a1a2e; margin-bottom: 36px; text-align: center; }
  .community-photos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .community-photo {
    border-radius: 12px; overflow: hidden; aspect-ratio: 1;
    position: relative; display: flex; align-items: center; justify-content: center; font-size: 3rem;
  }
  .community-photo .overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, transparent 40%, rgba(30,0,80,.5));
  }
  .community-nav { display: flex; gap: 10px; justify-content: center; margin-top: 24px; }
  .community-nav button {
    width: 34px; height: 34px; border-radius: 50%;
    border: 1px solid #ddd; background: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: .9rem; transition: all .2s; font-family: 'Nunito', sans-serif;
  }
  .community-nav button:hover { border-color: #e040fb; color: #e040fb; }

  /* ───── YOUTUBE ───── */
  .youtube-section {
    background: #fff; padding: 50px 60px;
    display: grid; grid-template-columns: 1fr 1.6fr; gap: 50px; align-items: center;
    border-top: 1px solid rgba(0,0,0,.06);
  }
  .yt-text h2 { font-family: 'Poppins', sans-serif; font-size: 1.6rem; font-weight: 700; color: #1a1a2e; margin-bottom: 10px; }
  .yt-text p  { color: #888; font-size: .85rem; margin-bottom: 18px; }
  .btn-yt {
    background: #ff1744; color: #fff; border: none;
    border-radius: 50px; padding: 11px 22px;
    font-size: .85rem; font-weight: 700; cursor: pointer;
    display: inline-flex; align-items: center; gap: 8px;
    font-family: 'Nunito', sans-serif;
  }
  .yt-videos { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .yt-video-card {
    border-radius: 12px; overflow: hidden;
    background: #1a1a2e; aspect-ratio: 16/10;
    display: flex; align-items: center; justify-content: center;
    font-size: 2.5rem; position: relative; cursor: pointer;
  }
  .yt-video-card .play-over {
    position: absolute; inset: 0; background: rgba(0,0,0,.3);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity .2s;
  }
  .yt-video-card:hover .play-over { opacity: 1; }
  .play-circle {
    width: 44px; height: 44px; border-radius: 50%;
    background: rgba(255,0,0,.85); display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 1rem;
  }

  /* ───── FINAL CTA ───── */
  .final-cta {
    background: linear-gradient(135deg, #00bcd4 0%, #0288d1 50%, #01579b 100%);
    padding: 90px 60px; text-align: center; position: relative; overflow: hidden;
  }
  .final-cta::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at center, rgba(255,255,255,.08) 0%, transparent 70%);
  }
  .final-cta h2 {
    color: #fff; font-family: 'Poppins', sans-serif;
    font-size: 2.4rem; font-weight: 800; max-width: 600px; margin: 0 auto 14px;
    position: relative; z-index: 2;
  }
  .final-cta p {
    color: rgba(255,255,255,.75); font-size: .95rem;
    max-width: 500px; margin: 0 auto 32px; position: relative; z-index: 2;
  }

  /* ───── FOOTER ───── */
  .footer-grid {
    background: #0d0630; padding: 60px;
    display: grid; grid-template-columns: 1.5fr repeat(3, 1fr); gap: 40px;
  }
  .footer-brand p { color: rgba(255,255,255,.5); font-size: .85rem; line-height: 1.7; margin-top: 14px; }
  .footer-col h4  { color: #fff; font-weight: 700; font-size: .9rem; margin-bottom: 16px; }
  .footer-col ul  { list-style: none; }
  .footer-col ul li { margin-bottom: 10px; }
  .footer-col ul li a {
    color: rgba(255,255,255,.5); font-size: .85rem; text-decoration: none; transition: color .2s;
  }
  .footer-col ul li a:hover { color: #e040fb; }
  .footer-bottom {
    background: #0a0525; padding: 20px 60px;
    display: flex; align-items: center; justify-content: space-between;
    color: rgba(255,255,255,.35); font-size: .8rem;
  }
  .social-links { display: flex; gap: 12px; }
  .social-btn {
    width: 32px; height: 32px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,.2); background: transparent;
    color: rgba(255,255,255,.5); font-size: .8rem;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .2s; font-family: 'Nunito', sans-serif;
  }
  .social-btn:hover { border-color: #e040fb; color: #e040fb; }
`;

export default globalStyles;