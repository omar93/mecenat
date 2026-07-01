<script>
  import Card from "../components/card.svelte";
  import Nav from "../components/nav.svelte";

  let { data } = $props();

  const lists = $derived(data.lists ?? []);
  const trending = $derived(data.trending ?? []);

  // Prefer the scraped homepage hero banner; fall back to the first offer.
  const feature = $derived(
    data.banner ??
      (lists[0]?.items?.[0]
        ? {
            title: lists[0].items[0].title,
            subtitle: lists[0].items[0].subtitle,
            image: lists[0].items[0].image,
            link: lists[0].items[0].url,
            linkText: "Till kampanjen",
          }
        : null)
  );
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

  <!-- Hero banner — scraped homepage banner (falls back to the first offer) -->
  <section class="hero" style:background-image={feature?.image ? `url('${feature.image}')` : null}>
    <div class="hero-inner">
      <div class="hero-text">
        <h1>{feature?.title ?? "DIN RUBRIK HÄR"}</h1>
        {#if feature?.subtitle}
          <p>{feature.subtitle}</p>
        {/if}
      </div>
      <a class="hero-cta" href={feature?.link ?? "/utforska"}>{feature?.linkText ?? "Till kampanjen"}</a>
    </div>
    <button class="hero-arrow" aria-label="Nästa">›</button>
  </section>

  <!-- One carousel section per scraped list -->
  {#each lists as list (list.id)}
    <section class="discount-section">
      <div class="section-header">
        <h2>{list.title}</h2>
        <a href="/utforska" class="see-all">→</a>
      </div>
      <div class="cards-scroll">
        {#each list.items as item (item.id)}
          <Card {item} />
        {/each}
      </div>
    </section>
  {/each}

  <!-- Trending offers -->
  {#if trending.length}
    <section class="discount-section">
      <div class="section-header">
        <h2>Trendar nu 🔥</h2>
        <a href="/utforska" class="see-all">→</a>
      </div>
      <div class="cards-scroll">
        {#each trending as item (item.id)}
          <Card {item} />
        {/each}
      </div>
    </section>
  {/if}

</div>

<!-- Bottom navigation -->
<Nav />

<style>
  :global(*, *::before, *::after) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :global(body) {
    background: var(--mec-bg);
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
    color: var(--mec-muted);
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
    background-color: #ccc; /* fallback while the image loads */
    background-size: cover;
    background-position: center;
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
    font-family: var(--mec-font-accent);
    font-size: 22px;
    font-weight: 700;
    text-transform: uppercase;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }

  .hero-text p {
    font-size: 13px;
    margin-top: 4px;
  }

  .hero-cta {
    background: var(--mec-orange);
    color: white;
    border: none;
    border-radius: var(--mec-radius-pill);
    padding: 10px 28px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    display: inline-block;
    text-decoration: none;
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
    margin-top: 22px;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .section-header h2 {
    font-family: var(--mec-font-accent);
    font-size: 18px;
    font-weight: 600;
  }

  .see-all {
    font-size: 20px;
    text-decoration: none;
    color: var(--mec-text);
    font-weight: 600;
  }

  .cards-scroll {
    display: flex;
    scrollbar-width: none;
    gap: 5%;
    overflow-x: auto;
    padding: 6px;
  }


  .cards-scroll::-webkit-scrollbar {
    display: none;
  }

  h2 {
    font-size:10px;
  }
</style>
