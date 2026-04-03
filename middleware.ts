import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    const { userId, sessionClaims, redirectToSignIn } = await auth();
    console.log("Middleware: Checking route", req.url);

    // Redirect unauthenticated users to sign-in
    if (!userId) {
      console.log("Middleware: Redirecting to sign in");
      return redirectToSignIn();
    }

    // RBAC: Check for admin role
    const role = sessionClaims?.metadata?.role;
    if (role !== "admin") {
      console.log("Middleware: Access denied. Redirecting to home.");
      return Response.redirect(new URL("/", req.url));
    }
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
