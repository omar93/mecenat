<script>
  import Info from "./helpers/info.svelte";
  import Heart from "./helpers/heart.svelte";

  let { item = null } = $props();

  // Fallback so a bare <Card /> (e.g. on the test page) still renders.
  const fallback = {
    title: "FIFA Fotbolls-VM – 50 % rabatt i 3 mån på TV4 Play Sport",
    subtitle: "Ingen bindningstid",
    brandName: "TV4 Play",
    brandLogo: "/images/tv4.png",
    image: "/images/banner.jpg",
    isCampaign: true,
  };

  const offer = $derived(item ?? fallback);
</script>

<div class="card">

  <div class="card-image">
    {#if offer.isCampaign}
      <span class="kampanj">KAMPANJ</span>
    {/if}
    <img src={offer.image ?? "/images/banner.jpg"} alt={offer.title} loading="lazy" />
  </div>

  <div class="card-body">

    <div class="mid-row">

      <button class="middle-svg" aria-label="Spara">
        <Heart />
      </button>

      <div class="logo-box">
        <img src={offer.brandLogo} alt={offer.brandName} loading="lazy" />
      </div>

      <div class="middle-svg">
        <Info />
      </div>

    </div>
    <p class="title">{offer.title}</p>
    {#if offer.subtitle}
      <span class="condition">{offer.subtitle}</span>
    {/if}
    <button class="cta">Till rabatten</button>
  </div>
</div>

<style>
  .card {
    flex-shrink: 0;
    width: 250px;
    height: 250px;
    border-radius: var(--mec-radius-card);
    background: var(--mec-surface);
    box-shadow: var(--mec-shadow-card);
    display: flex;
    flex-direction: column;
  }

  .card-image {
    position: relative;
    width: 100%;
  }

  .card-image img {
    height: 100%;
    width: 100%;
    border-top-right-radius: var(--mec-radius-card);
    border-top-left-radius: var(--mec-radius-card);
  }

  .kampanj {
    position: absolute;
    height: 22.5px;
    width: 75px;
    top: 10px;
    left: -6px;
    background: var(--mec-orange);
    color: white;
    font-size: 12px;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 3px;
    z-index: 1;
  }

  .card-body {
    position: relative;
    background: white;
    margin-top: -22.5px;
    padding: 0 10px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    z-index: 2;
    flex: 1;          /* fill the remaining card height */
    min-height: 0;    /* allow the clamped title to shrink inside the flex column */
    border-bottom-left-radius: var(--mec-radius-card);
    border-bottom-right-radius: var(--mec-radius-card);
  }

  .mid-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-top: -25px;
    position: relative;
    z-index: 1;
  }

  .logo-box {
    background: white;
    border-radius: var(--mec-radius-sm);
    height: 50px;
    width: 125px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
  }

  .logo-box img {
    max-width: 86%;
    max-height: 86%;
    object-fit: contain;
    margin-top: 5px;
  }

  .middle-svg {
    display: flex;
    align-items: center;
    padding: 4px;
    margin-top: 20px;
    position: relative;
  }

  button  {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font: inherit;
    cursor: pointer;
    outline: inherit;
  }

  .title {
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    color: var(--mec-text);
    line-height: 1.4;
    margin: 0;
    /* Clamp to 2 lines so title length can't change the layout height */
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }

  .condition {
    font-size: 12px;
    color: var(--mec-orange);
    font-weight: 500;
    /* Keep the subtitle on a single line with an ellipsis */
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cta {
    background: var(--mec-teal);
    color: white;
    border: none;
    border-radius: var(--mec-radius-pill);
    padding: 9px 0;
    width: 82%;
    height: 30px;
    font-size: 14px;
    cursor: pointer;
    margin-top: auto;   /* pin to the bottom so every card's button aligns */
    flex-shrink: 0;     /* never let the button compress */
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mec-font);
    font-weight: 500;
  }
</style>
