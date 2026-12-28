import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { getSafeReturnTo } from "@/src/lib/getSafeReturnTo";

// Устаревший адрес каталога.
export const GET = (request: NextRequest) => {
  redirect(getSafeReturnTo(request.nextUrl.searchParams.get("returnTo")));
};
