export const dynamic = "force-dynamic";
import { MetadataRoute } from "next";
import { supabaseAdmin } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://hrlgfr.vercel.app";

  // Static routes
  const routes = [
    "",
    "/about",
    "/blog",
    "/projects",
    "/achievements",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));

  // Fetch blog posts for dynamic routes
  const { data: posts } = await supabaseAdmin
    .from("posts")
    .select("slug, created_at")
    .is("deleted_at", null);

  const blogRoutes =
    posts?.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.created_at).toISOString(),
    })) || [];

  return [...routes, ...blogRoutes];
}
