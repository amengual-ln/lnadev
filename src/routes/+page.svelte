<script>
  import Header from '../components/Header.svelte';
  import Hero from '../components/Hero.svelte';
  import Experience from '../components/Experience.svelte';
  import Snow from '../components/Snow.svelte';
  import { CHRISTMAS_MODE } from '$lib/config.js';
</script>

<Header />
{#if CHRISTMAS_MODE}<Snow />{/if}
<main>
  <Hero />
  <Experience />
</main>
