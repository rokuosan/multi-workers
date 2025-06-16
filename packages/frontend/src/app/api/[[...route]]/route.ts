import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Hono } from "hono";

const app = new Hono().basePath("/api")
  .all("**", async (c) => {
    const ctx = getCloudflareContext();
    return await ctx.env.API.fetch(c.req.raw);
  })


export const GET = app.fetch;
export const POST = app.fetch;
export const PUT = app.fetch;
export const DELETE = app.fetch;
