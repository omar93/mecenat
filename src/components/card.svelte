<script>
    import Info from "./helpers/info.svelte";
</script>

<div id="wrapper">

  <div id="kampanj">KAMPANJ</div>

  <!-- svelte-ignore a11y_missing_attribute -->
  <img src="/images/banner.jpg"/>

  <a id="mini-logo" href="link-to-details">
    <!-- svelte-ignore a11y_missing_attribute -->
    <img src="/images/tv4.png"/>
  </a>

  <a id="description" href="link-to-details">jag är texten under mini loggan</a>

  <div id="info">
    <Info/>
  </div>

  <p>
    FIFA Fotbolls-VM – 50 % rabatt i 3 mån på TV4 Play Sport
  </p>

  <span id="orange-text">Ingen bindningstid</span>

  <a id="blue-button" href="link-to-details">Till rabatten</a>

</div>


<style>

  #kampanj {
    position: absolute;
    background-color: rgb(239, 110, 0);
    width:30%;
    height: 20px;
    border-radius: 3px;
    color:white;
    left:-5px;
    top: 10px;
    font-size: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  #wrapper {
    font-family: sans-serif;
    position: relative;
    width: 250px;
    height: 250px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
  }

  div > img {
    flex-basis: 25%;
    border-radius: 10px;
  }

  div > a {
    text-align: center;
    padding: 5px;
  }

  #mini-logo {
    z-index: 1;
    flex: 1;
    position: absolute;
    top: 35%;
    transform: translateY(-50%);
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 4px;
    height: 50px;
    width: 50%;
    background-size: contain;
    background-repeat: no-repeat;
    background-color: white;
  }

  #mini-logo >img {
    width: 60%;
    height: 80%;
    margin-top: 2%;
    
  }

  a {
    text-decoration: none;
    color: black
  }

  #description {
    position: absolute;
    top: 30%;
    background-color: white;
    width: 96%;
    height: 60%;
    color: transparent;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
  }

  #blue-button {
    position: absolute;
    bottom: 25px;
    left: 50%;
    transform: translateX(-50%);
    width: 75%;
    height: 20px;
    background-color: #10a5c5;
    color: white;
    border-radius: 2rem;

  }

  #info {
    position: absolute;
    top: 90px;
    right: 10px;
  }

  p {
    display: table-cell;
    vertical-align: middle;
    text-align: center;
    position: absolute;
    font-size: 13px;
    top: 45%;
    color:black;
    z-index: 1;
    width: 85%;
    left: 10%;
  }

  #orange-text {
    position: absolute;
    width: 80%;
    left: 30%;
    top: 65%;
    font-size: 13px;
    color:orange;
    z-index: 2;
  }
  </style>
