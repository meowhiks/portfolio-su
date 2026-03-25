import fs from "node:fs/promises";
import express from "express";
import contactHandler from "./api/contact.js";

const isProd = process.env.NODE_ENV === "production" || process.argv.includes("--prod");
const port = Number(process.env.PORT) || 5173;
const base = process.env.BASE || "/";

const app = express();
app.use(express.json());

// Keep webhook endpoint working in SSR mode.
app.post("/api/contact", (req, res) => contactHandler(req, res));

let vite;
if (!isProd) {
  const { createServer } = await import("vite");
  vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    base,
  });
  app.use(vite.middlewares);
} else {
  const compression = (await import("compression")).default;
  const sirv = (await import("sirv")).default;
  app.use(compression());
  app.use(base, sirv("./dist/client", { extensions: [] }));
}

app.use("*all", async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, "/");
    let template;
    let render;

    if (!isProd) {
      template = await fs.readFile("./index.html", "utf-8");
      template = await vite.transformIndexHtml(url, template);
      render = (await vite.ssrLoadModule("/src/entry-server.tsx")).render;
    } else {
      template = await fs.readFile("./dist/client/index.html", "utf-8");
      render = (await import("./dist/server/entry-server.js")).render;
    }

    const appHtml = render();
    const html = template.replace("<!--app-html-->", appHtml);

    res.status(200).set({ "Content-Type": "text/html" }).end(html);
  } catch (e) {
    vite?.ssrFixStacktrace(e);
    const err = e instanceof Error ? e : new Error("Unknown SSR error");
    res.status(500).end(err.stack);
  }
});

app.listen(port, () => {
  console.log(`SSR server running: http://localhost:${port}`);
});
