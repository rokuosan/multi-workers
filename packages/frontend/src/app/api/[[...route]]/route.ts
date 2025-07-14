import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Hono } from "hono";
import { NextResponse } from "next/server";

const app = new Hono().basePath("/api")
  .all("**", async (c) => {
    const ctx = getCloudflareContext();
    const res = await ctx.env.API.fetch(c.req.url, c.req.raw);
    return new NextResponse(res.body, res);
  });


export const GET = app.fetch;
export const POST = app.fetch;
export const PUT = app.fetch;
export const DELETE = app.fetch;
