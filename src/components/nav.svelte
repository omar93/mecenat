<script>
  import Hem from "./navbar/hem.svelte";
  import Utforska from "./navbar/utforska.svelte";
  import StudentCard from "./navbar/studentCard.svelte";
  import Kampanj from "./navbar/kampanj.svelte";
  import Nyheter from "./navbar/nyheter.svelte";
</script>

<nav class="tabbar" aria-label="Huvudmeny">
  <div>
    <Hem />
  </div>
  <div>
    <Utforska />
  </div>
  <div>
    <StudentCard />
  </div>
  <div>
    <Kampanj />
  </div>
  <div>
    <Nyheter />
  </div>
</nav>

<style>
  .tabbar {
    height: 71px;
    position: fixed;
    z-index: 100;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 480px;
    display: flex;
    align-items: end;
    justify-content: space-around;
    background: white;
    border-top: 1px solid var(--mec-border);
    font-family: var(--mec-font);
  }

  .tabbar > * {
    margin-bottom: 10px;
  }
  .tabbar :global(.tab) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-width: 48px;
    border: 0;
    cursor: pointer;
    color: var(--mec-text);
    text-decoration: none;
  }
  .tabbar :global(.tab svg) {
    width: 22.5px;
    height: 22.5px;
  }
  /* Middle "Kort" tab icon is larger than the rest, like the real site */
  .tabbar :global(#card svg) {
    width: 32px;
    height: 32px;
    margin-bottom: 50px;
  }
  .tabbar :global(.tab span) {
    font-size: 10px;
    font-weight: 00;
    text-transform: uppercase;
  }

    .tabbar :global(#card span) {
    margin-bottom: 45px;
  }
  .tabbar :global(.tab[aria-current="page"]) {
    color: var(--mec-teal-dark);
  }
</style>
