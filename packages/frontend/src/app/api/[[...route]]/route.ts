import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Hono } from "hono";

const app = new Hono().basePath("/api")
  .all("**", async (c) => {
    const ctx = getCloudflareContext();
    const res = await ctx.env.API.fetch(c.req.url, {
      cf: c.req.raw.cf,
      headers: c.req.raw.headers,
      method: c.req.raw.method,
      body: c.req.raw.body,
    });
    console.log(res);
    return c.json({
      status: res.status,
      statusText: res.statusText,
      headers: Object.fromEntries(res.headers.entries()),
      body: await res.text(),
    })
  })


export const GET = app.fetch;
export const POST = app.fetch;
export const PUT = app.fetch;
export const DELETE = app.fetch;
