import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/lib/site-config";

// While campaigns are switched off (showCampaigns in lib/site-config.ts),
// the /events page answers with a real 404 instead of rendering.
export function middleware(req: NextRequest) {
  if (!siteConfig.showCampaigns) {
    return NextResponse.rewrite(new URL("/page-not-found", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/events", "/events/:path*"] };
