<script>
  import Hem from "./navbar/hem.svelte";
  import Utforska from "./navbar/utforska.svelte";
  import StudentCard from "./navbar/studentCard.svelte";
  import Kampanj from "./navbar/kampanj.svelte";
  import Nyheter from "./navbar/nyheter.svelte";
</script>

<nav class="tabbar" aria-label="Huvudmeny">
  <Hem />
  <Utforska />
  <StudentCard />
  <Kampanj />
  <Nyheter />
</nav>

<style>
  .tabbar {
    height: 60px;
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 480px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: white;
    border-top: 1px solid #e5e5e5;
    font-family: "Roboto", "Helvetica Neue", "Helvetica", "Arial", sans-serif;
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
    color: black;
    text-decoration: none;
  }
  .tabbar :global(.tab svg) {
    width: 22.5px;
    height: 22.5px;
  }
  .tabbar :global(.tab span) {
    font-size: 8px;
    font-weight: 100;
    text-transform: uppercase;
  }
  .tabbar :global(.tab[aria-current="page"]) {
    color: #0d849e;
  }
</style>
