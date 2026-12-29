/**
 * Bundled sandboxed playground documents. Keeping the HTML here (instead of in
 * an MDX expression prop) keeps the seed article small and makes the demo
 * available to the client component without serialising a long prop.
 */
export const playgrounds: Record<string, string> = {
  "regex-probe": `<!doctype html>
<html>
<body style="font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0">
  <p style="margin-top:0;color:#94a3b8">A tiny, sandboxed example.</p>
  <button id="run" style="background:#5eead4;border:0;border-radius:999px;padding:10px 16px;font-weight:700">Run check</button>
  <pre id="out" style="margin-top:16px;white-space:pre-wrap">Ready.</pre>
  <script>
    const input = "Donovan Roberts works in Louisville, Kentucky.";
    const pattern = /\\b[A-Z][a-z]+\\b/g;
    document.getElementById("run").onclick = () => {
      document.getElementById("out").textContent = "Matches: " + input.match(pattern).join(" · ");
    };
  </script>
</body>
</html>`,
};
