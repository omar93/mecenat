<script>
  import Info from "./helpers/info.svelte";
</script>

<div class="card">
  <div class="card-image">
    <span class="kampanj">KAMPANJ</span>
    <img src="/images/banner.jpg" alt="" />
  </div>
  <div class="card-body">
    <div class="mid-row">
      <button class="fav-btn" aria-label="Spara">
        <Info />
      </button>
      <div class="logo-box">
        <img src="/images/tv4.png" alt="logo" />
      </div>
      <div class="info-wrap"><Info /></div>
    </div>
    <p class="title">FIFA Fotbolls-VM – 50 % rabatt i 3 mån på TV4 Play Sport</p>
    <span class="condition">Ingen bindningstid</span>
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
    overflow: visible;
  }

  .card-image {
    position: relative;
    height: 108px;
    border-radius: 12px 12px 0 0;
    overflow: hidden;
  }

  .card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .kampanj {
    position: absolute;
    top: 10px;
    left: -4px;
    background: rgb(239, 110, 0);
    color: white;
    font-size: 10px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 3px;
    z-index: 1;
  }

  .card-body {
    padding: 0 10px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    border-radius: 0 0 12px 12px;
  }

  .mid-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-top: -18px;
    position: relative;
    z-index: 1;
  }

  .fav-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
  }

  .logo-box {
    background: white;
    border-radius: 8px;
    height: 42px;
    width: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 6px rgba(0,0,0,0.12);
    padding: 4px;
  }

  .logo-box img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .info-wrap {
    display: flex;
    align-items: center;
    padding: 4px;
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
    width: 92%;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    margin-top: 2px;
    font-family: sans-serif;
  }
</style>
