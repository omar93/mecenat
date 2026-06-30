<script>
  import Card from "../../components/card.svelte";
  import Arrow from "../../components/helpers/arrow.svelte";
  import Heart from "../../components/helpers/heart.svelte";
  import Message from "../../components/helpers/message.svelte";
  import Info from "../../components/helpers/info.svelte";
  import Nav from "../../components/nav.svelte";
    import Search from "../../components/helpers/search.svelte";
</script>

<div class="app">

  <!-- Orange brand header -->
  <div class="brand-header">
    <div class="brand-logo">
      <svg viewBox="0 0 28 20" width="32" height="24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round">
        <rect x="1" y="1" width="26" height="18" rx="2"/>
        <line x1="6" y1="7" x2="16" y2="7"/>
        <line x1="6" y1="11" x2="22" y2="11"/>
        <line x1="6" y1="15" x2="13" y2="15"/>
      </svg>
      <span>alumni</span>
    </div>
  </div>

  <!-- Search header -->
  <header>
    <div class="search-bar">
    <Search />
      <span class="placeholder">Hitta dina rabatter</span>
    </div>
      <Heart />
      <Message />
  </header>

  <!-- Hero banner -->
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-text">
        <h1>20 % RABATT HOS LYKO</h1>
        <p>Just nu! Fynda bland tusentals skönhets- och hårvårdsfavoriter med 20 % alumnirabatt.</p>
      </div>
      <button class="hero-cta">Till kampanjen</button>
    </div>
    <button class="hero-arrow" aria-label="Nästa">›</button>
  </section>

  <!-- Discount section -->
  <section class="discount-section">
    <div class="section-header">
      <h2>Somriga alumnirabatter ☀️</h2>
            <div>
        <Arrow />
      </div>
    </div>
    <div class="cards-scroll">
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
    </div>
  </section>

  <!-- Travel section -->
  <section class="discount-section" style="margin-top: 20px;">
    <div class="section-header">
      <h2>Boka nästa äventyr 🌍</h2>
      <div>
        <Arrow />
      </div>
    </div>
    <div class="cards-scroll">
      <Card />
      <Card />
      <Card />
    </div>
  </section>

  <!-- Bottom navigation -->
  <div class="bottom-nav">
    <Nav />
  </div>

</div>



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

  /* Brand header */
  .brand-header {
    background: rgb(239, 110, 0);
    padding: 14px 20px;
    display: flex;
    align-items: center;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    color: white;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.5px;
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
    color: #020202;
    font-size: 16px;
    height: 50px;
  }

  .placeholder {
    color: #8c8c8ceb;
    font-size: 16px;
  }


  /* Hero */
  .hero {
    position: relative;
    margin: 12px;
    border-radius: 14px;
    overflow: hidden;
    background: linear-gradient(135deg, #e8c8d8 0%, #d4b8c8 40%, #c8a8b8 100%);
    height: 240px;
    display: flex;
    align-items: flex-end;
  }

  .hero-inner {
    width: 100%;
    padding: 20px;
    background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    color: white;
  }

  .hero-text h1 {
    font-size: 24px;
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1.1;
  }

  .hero-text p {
    font-size: 13px;
    margin-top: 6px;
    line-height: 1.4;
    opacity: 0.95;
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
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .section-header h2 {
    font-weight: 500;
  }

  .see-all {
    font-size: 20px;
    text-decoration: none;
    color: #333;
    font-weight: 600;
  }

  .cards-scroll {
    display: flex;
    gap: 22px;
    overflow-x: auto;
    height: 280px;
    padding-bottom: 8px;
    scrollbar-width: none;
  }

  .cards-scroll::-webkit-scrollbar {
    display: none;
  }

  /* Bottom nav */
  .bottom-nav {
    z-index: 10;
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
</style>
