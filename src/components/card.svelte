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
    <img src={offer.image ?? "/images/banner.jpg"} alt={offer.title} />
  </div>

  <div class="card-body">

    <div class="mid-row">

      <button class="middle-svg" aria-label="Spara">
        <Heart />
      </button>

      <div class="logo-box">
        <img src={offer.brandLogo} alt={offer.brandName} />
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
    border-radius: 12px;
    background: white;
    box-shadow: 0 1px 6px rgba(0,0,0,0.08);
    font-family: sans-serif;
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
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
  }

  .kampanj {
    position: absolute;
    height: 22.5px;
    width: 75px;
    top: 10px;
    left: -6px;
    background: rgb(239, 110, 0);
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
    border-radius: 8px;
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
    color: #111;
    line-height: 1.4;
    margin: 0;
  }

  .condition {
    font-size: 12px;
    color: rgb(239, 110, 0);
    font-weight: 500;
  }

  .cta {
    background: #10a5c5;
    color: white;
    border: none;
    border-radius: 999px;
    padding: 9px 0;
    width: 82%;
    height: 30px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    margin-top: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Roboto, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
    font-weight: 500;
  }
</style>
