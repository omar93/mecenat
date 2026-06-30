<script lang="ts">
  let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  let result: any = null;
  let errorMessage = '';
  let saveToFile = true;

  async function scrape() {
    status = 'loading';
    result = null;
    errorMessage = '';

    try {
      const res = await fetch(`/api/scrape?save=${saveToFile}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? 'Scraping failed');
      }

      result = data;
      status = 'success';

      // Also trigger a browser download of the JSON
      downloadJson(data);
    } catch (err: any) {
      errorMessage = err.message ?? 'Something went wrong';
      status = 'error';
    }
  }

  function downloadJson(data: any) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mecenat_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
</script>

<main>
  <header>
    <h1>🎓 Mecenat Scraper</h1>
    <p>Fetch all current student discounts from mecenat.com and export as JSON.</p>
  </header>

  <section class="controls">
    <label class="toggle">
      <input type="checkbox" bind:checked={saveToFile} />
      Also save to <code>mecenat_data.json</code> on the server
    </label>

    <button
      on:click={scrape}
      disabled={status === 'loading'}
      class="scrape-btn"
      class:loading={status === 'loading'}
    >
      {#if status === 'loading'}
        ⏳ Scraping...
      {:else}
        ⬇️ Grab All Data
      {/if}
    </button>
  </section>

  {#if status === 'error'}
    <div class="alert error">
      ❌ {errorMessage}
    </div>
  {/if}

  {#if status === 'success' && result}
    <div class="alert success">
      ✅ Done! Scraped <strong>{result.totalOffers}</strong> offers across
      <strong>{result.lists.length}</strong> lists.
      <br />
      Scraped at: {new Date(result.scrapedAt).toLocaleString()}
      <br />
      <em>A JSON file has been downloaded to your browser.</em>
      {#if saveToFile}<br /><em>Also saved to <code>mecenat_data.json</code> on the server.</em>{/if}
    </div>

    <section class="preview">
      <h2>Preview</h2>
      {#each result.lists as list}
        <details open>
          <summary>
            <strong>{list.title}</strong>
            — {list.items.length} offers
          </summary>
          <table>
            <thead>
              <tr>
                <th>Brand</th>
                <th>Offer</th>
                <th>Valid Until</th>
                <th>Campaign</th>
              </tr>
            </thead>
            <tbody>
              {#each list.items as item}
                <tr>
                  <td>
                    <img src={item.brandLogo} alt={item.brandName} height="24" />
                    {item.brandName}
                  </td>
                  <td>
                    <a href={item.url} target="_blank">{item.title}</a>
                    {#if item.subtitle}
                      <small>{item.subtitle}</small>
                    {/if}
                  </td>
                  <td>{new Date(item.validTo).toLocaleDateString('sv-SE')}</td>
                  <td>{item.isCampaign ? '🏷️' : '—'}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </details>
      {/each}

      {#if result.trending.length > 0}
        <details>
          <summary><strong>Trending</strong> — {result.trending.length} offers</summary>
          <ul>
            {#each result.trending as item}
              <li><a href={item.url} target="_blank">{item.brandName}: {item.title}</a></li>
            {/each}
          </ul>
        </details>
      {/if}
    </section>
  {/if}
</main>

<style>
  :global(body) {
    font-family: system-ui, sans-serif;
    background: #f4f6f9;
    margin: 0;
    padding: 0;
  }

  main {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }

  header h1 {
    font-size: 2rem;
    margin-bottom: 0.25rem;
  }

  header p {
    color: #555;
    margin-top: 0;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin: 1.5rem 0;
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.95rem;
    cursor: pointer;
  }

  .scrape-btn {
    background: #e8671a;
    color: white;
    border: none;
    padding: 0.75rem 2rem;
    font-size: 1.1rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s, transform 0.1s;
  }

  .scrape-btn:hover:not(:disabled) {
    background: #c9551a;
    transform: translateY(-1px);
  }

  .scrape-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .alert {
    padding: 1rem 1.25rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }

  .alert.success {
    background: #d4edda;
    border: 1px solid #c3e6cb;
    color: #155724;
  }

  .alert.error {
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    color: #721c24;
  }

  .preview h2 {
    margin-bottom: 1rem;
  }

  details {
    background: white;
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1rem;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  }

  summary {
    cursor: pointer;
    font-size: 1rem;
    padding: 0.25rem 0;
    list-style: none;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 0.75rem;
    font-size: 0.9rem;
  }

  th {
    text-align: left;
    padding: 0.5rem;
    border-bottom: 2px solid #eee;
    color: #555;
    font-weight: 600;
  }

  td {
    padding: 0.5rem;
    border-bottom: 1px solid #f0f0f0;
    vertical-align: middle;
  }

  td img {
    vertical-align: middle;
    margin-right: 0.4rem;
    border-radius: 3px;
  }

  td small {
    display: block;
    color: #888;
    font-size: 0.8rem;
  }

  a {
    color: #1a73e8;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  code {
    background: #eee;
    padding: 0.1em 0.4em;
    border-radius: 3px;
    font-size: 0.85em;
  }
</style>