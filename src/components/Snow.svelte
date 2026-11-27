<script>
  // Deterministic positions keep server rendering and hydration in sync.
  const flakes = Array.from({ length: 42 }, (_, i) => ({
    left: (i * 47.3) % 100,
    size: 1.5 + (i % 5) * 0.7,
    duration: 22 + (i * 7) % 21,
    delay: -((i * 13) % 43),
    sway: 12 + (i * 11) % 36,
    opacity: 0.2 + (i % 4) * 0.1
  }));
</script>

<div class="snow" aria-hidden="true">
  {#each flakes as flake, i}
    <span class="fall" class:near={i % 5 === 0} style="--left: {flake.left}%; --size: {flake.size}px; --duration: {flake.duration}s; --delay: {flake.delay}s; --sway: {flake.sway}px; --opacity: {flake.opacity}">
      <span class="flake"></span>
    </span>
  {/each}
</div>

<style>
  .snow { position: fixed; inset: 0; z-index: 20; overflow: hidden; pointer-events: none; }
  .fall { position: absolute; top: -1rem; left: var(--left); animation: snowfall var(--duration) linear var(--delay) infinite; }
  .flake { display: block; width: var(--size); height: var(--size); border-radius: 50%; background: #c2d2de; opacity: var(--opacity); animation: sway 7s ease-in-out var(--delay) infinite alternate; }
  .near .flake { filter: blur(0.7px); }
  :global(html.dark) .flake { background: #f3f7fc; }
  @keyframes snowfall { to { transform: translateY(calc(100dvh + 2rem)); } }
  @keyframes sway { from { transform: translateX(calc(-1 * var(--sway))); } to { transform: translateX(var(--sway)); } }
  @media (max-width: 48rem) { .fall:nth-child(even) { display: none; } }
  @media (prefers-reduced-motion: reduce) { .snow { display: none; } }
  @media print { .snow { display: none; } }
</style>
