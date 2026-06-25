<script>
  import Card from "../components/card.svelte";
</script>

<div class="app">

  <!-- Search header -->
  <header>
    <div class="search-bar">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#888" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span class="placeholder">Hitta dina studentrabatter</span>
    </div>
    <button class="icon-btn" aria-label="Hjälp">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>
    </button>
    <button class="icon-btn" aria-label="Profil">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
    </button>
  </header>

  <!-- Hero banner -->
  <section class="hero">
    <div class="hero-inner">
      <!-- Placeholder area — swap for your real banner image/content -->
      <div class="hero-text">
        <h1>DIN RUBRIK HÄR</h1>
        <p>Beskrivning av kampanjen eller erbjudandet för studenter.</p>
      </div>
      <button class="hero-cta">Till kampanjen</button>
    </div>
    <button class="hero-arrow" aria-label="Nästa">›</button>
  </section>

  <!-- Discount section -->
  <section class="discount-section">
    <div class="section-header">
      <h2>Somriga studentrabatter ☀️</h2>
      <a href="/utforska" class="see-all">→</a>
    </div>
    <div class="cards-scroll">
      <Card />
      <Card />
    </div>
  </section>

</div>

<!-- Bottom navigation -->
<nav class="bottom-nav">
  <a href="/" class="nav-item active">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
    <span>HEM</span>
  </a>
  <a href="/utforska" class="nav-item">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    <span>UTFORSKA</span>
  </a>
  <a href="/kort" class="nav-item">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
    <span>KORT</span>
  </a>
  <a href="/kampanjer" class="nav-item">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    <span>KAMPANJER</span>
  </a>
  <a href="/nyheter" class="nav-item">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v6l2-1 2 1V2"/><rect x="2" y="2" width="20" height="20" rx="2"/></svg>
    <span>NYHETER</span>
  </a>
</nav>

<style>
  :global(*, *::before, *::after) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :global(body) {
    background: #f0f0f0;
    font-family: sans-serif;
  }

  .app {
    max-width: 480px;
    margin: 0 auto;
    background: #f0f0f0;
    min-height: 100dvh;
    padding-bottom: 72px;
  }

  /* Header */
  header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    background: white;
  }

  .search-bar {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f0f0f0;
    border-radius: 999px;
    padding: 8px 14px;
    color: #888;
    font-size: 14px;
  }

  .placeholder {
    color: #aaa;
    font-size: 14px;
  }

  .icon-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #333;
    display: flex;
    align-items: center;
    padding: 4px;
  }

  /* Hero */
  .hero {
    position: relative;
    margin: 12px;
    border-radius: 14px;
    overflow: hidden;
    background: #ccc; /* swap for your image */
    height: 240px;
    display: flex;
    align-items: flex-end;
  }

  .hero-inner {
    width: 100%;
    padding: 20px;
    background: linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    color: white;
    text-align: center;
  }

  .hero-text h1 {
    font-size: 22px;
    font-weight: 800;
    text-transform: uppercase;
  }

  .hero-text p {
    font-size: 13px;
    margin-top: 4px;
  }

  .hero-cta {
    background: rgb(239, 110, 0);
    color: white;
    border: none;
    border-radius: 999px;
    padding: 10px 28px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
  }

  .hero-arrow {
    position: absolute;
    left: 6px;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255,255,255,0.3);
    border: none;
    color: white;
    font-size: 22px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Discount section */
  .discount-section {
    padding: 0 12px;
    width: 100%;
    padding:0px;
    margin: 0px;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .section-header h2 {
    font-size: 18px;
    font-weight: 700;
  }

  .see-all {
    font-size: 20px;
    text-decoration: none;
    color: #333;
    font-weight: 600;
  }

  .cards-scroll {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding-bottom: 8px;
    scrollbar-width: none;
  }

  .cards-scroll::-webkit-scrollbar {
    display: none;
  }

  /* Bottom nav */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 480px;
    background: white;
    display: flex;
    border-top: 1px solid #e5e5e5;
  }

  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 10px 4px;
    text-decoration: none;
    color: #888;
    font-size: 10px;
    font-weight: 600;
  }

  .nav-item.active {
    color: #333;
  }
</style>
