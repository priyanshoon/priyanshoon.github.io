import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import sharp from "sharp";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

async function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  // Quantize/compress the PNG so generated OG images stay below WhatsApp's
  // 500 KB limit while keeping the 1200x630 dimensions.
  return sharp(pngData.asPng())
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toBuffer();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await postOgImage(post);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await siteOgImage();
  return svgBufferToPngBuffer(svg);
}
