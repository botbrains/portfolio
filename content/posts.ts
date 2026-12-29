import type { PostSeed } from "./types";

const bilingualPlayground = {
  title: "Regex probe — click to run",
  code: `<!doctype html>
<html>
<body style="font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: #e2e8f0">
  <p style="margin-top:0;color:#94a3b8">A tiny, sandboxed example.</p>
  <button id="run" style="background:#5eead4;border:0;border-radius:999px;padding:10px 16px;font-weight:700">Run check</button>
  <pre id="out" style="margin-top:16px;white-space:pre-wrap">Ready.</pre>
  <script>
    const input = "Donovan Roberts works in Louisville, Kentucky.";
    const pattern = /\\\\b[A-Z][a-z]+\\\\b/g;
    document.getElementById("run").onclick = () => {
      document.getElementById("out").textContent = "Matches: " + input.match(pattern).join(" · ");
    };
  </script>
</body>
</html>`,
};

export const posts: PostSeed[] = [
  {
    slug: "what-enterprise-support-taught-me-about-shipping-software",
    status: "published",
    publishedAt: "2026-02-18T15:00:00.000Z",
    coverImageUrl: null,
    tags: ["support", "quality", "software"],
    translations: {
      en: {
        title: "What enterprise support taught me about shipping software",
        excerpt:
          "Three years of troubleshooting at Cengage Group shaped how I build: reproduce first, escalate with evidence, and write the fix down.",
        bodyMdx: `At Cengage Group I resolved support tickets across hardware, Windows, third-party applications, and internally built web tools. The work was measured on response times and quality assurance, and I finished as the highest-rated agent for QA points.

That experience changed how I build software. Support is not a separate skill that sits beside development. It is a feedback loop that makes the development better.

## Reproduce before you rewrite

The fastest way to waste a day is to guess at a fix before you can repeat the failure. In support I learned to collect the exact steps, the environment, and the first point where behavior diverged from expectations.

I use the same habit in code. Before changing a pricing calculation or a webhook handler, write down the failing input and the expected behavior. If I cannot reproduce it, I do not understand it yet.

<Callout title="The support habit that ships better code">
A bug report without steps is a rumor. A bug report with steps is a test case waiting for a name.
</Callout>

## Escalate with evidence

Support work sits between the person using the product and the engineers who can change it. The useful handoff is not “it broke.” It is a short record: what the person tried, what happened, what should have happened, and which logs or screenshots support the claim.

That is why I care about clear reproduction steps when I write issues, and why I like tests that fail for a reason a teammate can read. Clear evidence shortens the distance between a problem and a fix.

## Document for the next person

At Cengage I documented root causes and resolutions in JIRA and contributed to the team knowledge base. The goal was not paperwork. It was making the next occurrence cheaper to solve.

The same principle applies to software. A README that explains a deployment edge case, a migration note that says why a column exists, or a comment that records a tradeoff is support work embedded in the product.

## What this means for the way I build

- **In support:** find the root cause, explain it plainly, and leave a record that helps the next person.
- **In field service:** follow the procedure, verify the repair, and communicate status before someone has to ask.
- **In development:** turn what I learn from failures into tests, safer defaults, and documentation.

The tools change. The loop does not: observe, reproduce, fix, verify, and document.`,
        seoTitle: "What enterprise support taught me about shipping software",
        seoDescription:
          "Lessons from enterprise technical support at Cengage Group: reproduce failures, escalate with evidence, document the fix, and turn support habits into better software.",
        published: true,
      },
      es: {
        title: "Lo que el soporte empresarial me enseñó sobre construir software",
        excerpt:
          "Tres años de soporte en Cengage Group moldearon mi forma de construir: reproducir primero, escalar con evidencia y documentar la solución.",
        bodyMdx: `En Cengage Group resolví tickets de soporte de hardware, Windows, aplicaciones de terceros y herramientas web desarrolladas internamente. El trabajo se medía por tiempos de respuesta y control de calidad, y terminé como el agente mejor valorado en puntos de QA.

Esa experiencia cambió mi forma de construir software. El soporte no es una habilidad separada de la programación. Es un ciclo de retroalimentación que mejora el desarrollo.

## Reproducir antes de reescribir

La forma más rápida de perder un día es adivinar una solución antes de poder repetir el fallo. En soporte aprendí a recopilar los pasos exactos, el entorno y el primer punto en el que el comportamiento se apartó de lo esperado.

Uso el mismo hábito en el código. Antes de cambiar un cálculo de precios o un manejador de webhooks, escribo la entrada que falla y el comportamiento esperado. Si no puedo reproducirlo, todavía no lo entiendo.

<Callout title="El hábito de soporte que produce mejor código">
Un reporte sin pasos es un rumor. Un reporte con pasos es una prueba esperando un nombre.
</Callout>

## Escalar con evidencia

El soporte está entre la persona que usa el producto y quien puede cambiarlo. La entrega útil no es “se rompió”. Es un registro breve: qué intentó la persona, qué ocurrió, qué debía ocurrir y qué registros o capturas respaldan la afirmación.

Por eso me importan los pasos claros de reproducción cuando escribo un issue, y por eso me gustan las pruebas que fallan por una razón que el equipo puede leer. La evidencia clara acorta la distancia entre el problema y la solución.

## Documentar para la siguiente persona

En Cengage documenté causas raíz y soluciones en JIRA y contribuí a la base de conocimiento del equipo. El objetivo no era papeleo. Era hacer que la siguiente aparición del problema fuera más barata de resolver.

El mismo principio se aplica al software. Un README que explica un caso límite de despliegue, una nota de migración que justifica una columna o un comentario que registra una decisión de diseño son trabajo de soporte dentro del producto.

## Qué significa esto para mi forma de construir

- **En soporte:** encontrar la causa raíz, explicarla con claridad y dejar un registro útil para la siguiente persona.
- **En servicio de campo:** seguir el procedimiento, verificar la reparación y comunicar el estado antes de que alguien tenga que preguntar.
- **En desarrollo:** convertir lo aprendido de cada fallo en pruebas, valores predeterminados más seguros y documentación.

Las herramientas cambian. El ciclo no: observar, reproducir, corregir, verificar y documentar.`,
        seoTitle: "Lo que el soporte empresarial me enseñó sobre construir software",
        seoDescription:
          "Lecciones de soporte técnico empresarial en Cengage Group: reproducir fallos, escalar con evidencia, documentar la solución y convertir hábitos de soporte en mejor software.",
        published: true,
      },
    },
  },
  {
    slug: "embedding-a-live-code-playground-without-slowing-down-the-page",
    status: "published",
    publishedAt: "2026-03-06T15:00:00.000Z",
    coverImageUrl: null,
    tags: ["mdx", "playground", "performance"],
    translations: {
      en: {
        title: "Embedding a live code playground without slowing down the page",
        excerpt:
          "A click-to-load iframe keeps a blog fast, safe, and still interactive. Here is the pattern and a small demo you can run.",
        bodyMdx: `A code playground makes a technical post easier to trust. Readers can change an input and see what happens instead of taking the author's word for it.

The problem is that an always-on playground is expensive. It ships a runtime, competes with the article for bandwidth, and can turn a fast page into a slow one before anyone has read the first paragraph.

## Load it on purpose

This site uses a click-to-load iframe. Before the reader asks for the demo, the page shows a poster and a button. Nothing from the demo origin is requested until the button is pressed. The frame is sandboxed, has a fixed aspect ratio so the layout does not jump, and keeps its own code away from the parent page.

For a JavaScript example, the code runs inside a sandboxed document with scripts allowed and no same-origin access. That is enough for a small demonstration and not enough for the demo to read cookies or reach into the portfolio.

## A small example

The code below is deliberately tiny. It takes a sentence, matches capitalized words, and prints them.

~~~js
const input = "Donovan Roberts works in Louisville, Kentucky.";
const pattern = /\\b[A-Z][a-z]+\\b/g;
const matches = input.match(pattern);
console.log(matches);
~~~

Press the button to run a self-contained version in an iframe.

<Playground title="${bilingualPlayground.title}" language="html" code={\`${bilingualPlayground.code}\`} />

<Callout title="Why not run visitors' code on the server?">
A blog does not need a remote code execution service. A sandboxed browser frame gives readers the same feedback without adding a server-side interpreter, a queue, or a new attack surface.
</Callout>

## What to keep in mind

- **Performance:** keep demo code off the first load. A poster and a button are cheap.
- **Isolation:** use the sandbox attribute, omit permissions you do not need, and do not allow top navigation.
- **Layout:** reserve the frame's space before it loads. Layout shift is still a performance bug.
- **Content:** a demo should explain one idea. If it needs a build step, link out instead.

MDX makes the writing part straightforward. The hard part is restraint: make the interactive piece worth the click, and keep the article useful before the click happens.`,
        seoTitle: "Embedding a live code playground without slowing down the page",
        seoDescription:
          "How to embed click-to-load, sandboxed code playgrounds in MDX with fixed layout, no third-party scripts on first load, and a small runnable example.",
        published: true,
      },
      es: {
        title: "Incrustar un playground de código en vivo sin ralentizar la página",
        excerpt:
          "Un iframe que se carga al hacer clic mantiene el blog rápido, seguro e interactivo. Aquí está el patrón y una demostración pequeña.",
        bodyMdx: `Un playground de código facilita confiar en un artículo técnico. Los lectores pueden cambiar una entrada y ver qué ocurre en lugar de aceptar la palabra del autor.

El problema es que un playground siempre activo es caro. Envía un entorno de ejecución, compite con el artículo por el ancho de banda y puede convertir una página rápida en una lenta antes de que alguien lea el primer párrafo.

## Cargarlo a propósito

Este sitio usa un iframe que se carga al hacer clic. Antes de que el lector pida la demostración, la página muestra una portada y un botón. No se solicita nada del origen de la demostración hasta pulsar el botón. El marco está aislado, tiene una proporción fija para que el diseño no salte y mantiene su código separado de la página principal.

Para un ejemplo de JavaScript, el código se ejecuta dentro de un documento aislado con scripts permitidos y sin acceso al mismo origen. Eso basta para una demostración pequeña y no permite que la demostración lea cookies ni acceda al portafolio.

## Un ejemplo pequeño

El código siguiente es deliberadamente diminuto. Toma una frase, encuentra palabras con mayúscula inicial y las imprime.

~~~js
const input = "Donovan Roberts works in Louisville, Kentucky.";
const pattern = /\\b[A-Z][a-z]+\\b/g;
const matches = input.match(pattern);
console.log(matches);
~~~

Pulsa el botón para ejecutar una versión autocontenida en un iframe.

<Playground title="${bilingualPlayground.title}" language="html" code={\`${bilingualPlayground.code}\`} />

<Callout title="¿Por qué no ejecutar el código de los visitantes en el servidor?">
Un blog no necesita un servicio de ejecución remota de código. Un marco aislado del navegador da la misma respuesta sin añadir un intérprete en el servidor, una cola ni una nueva superficie de ataque.
</Callout>

## Qué tener en cuenta

- **Rendimiento:** mantén el código de la demostración fuera de la primera carga. Una portada y un botón son baratos.
- **Aislamiento:** usa el atributo sandbox, omite permisos innecesarios y no permitas la navegación superior.
- **Diseño:** reserva el espacio del marco antes de que cargue. El desplazamiento de diseño sigue siendo un error de rendimiento.
- **Contenido:** una demostración debe explicar una idea. Si necesita un paso de compilación, enlaza a otra página.

MDX facilita la parte de escribir. Lo difícil es la contención: haz que la pieza interactiva merezca el clic y mantén el artículo útil antes de ese clic.`,
        seoTitle: "Incrustar un playground de código en vivo sin ralentizar la página",
        seoDescription:
          "Cómo incrustar playgrounds de código aislados y con carga al clic en MDX, con diseño fijo, sin scripts de terceros en la primera carga y un ejemplo ejecutable.",
        published: true,
      },
    },
  },
];
