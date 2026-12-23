import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|whatsapp|_next|_vercel|.*\\..*|.*opengraph-image).*)"],
};
