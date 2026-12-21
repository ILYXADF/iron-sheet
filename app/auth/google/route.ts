import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase/server"

const NEXT_COOKIE_NAME = "iron_sheet_auth_next"

function resolveRedirectBase(request: Request): string {
  const { origin, protocol } = new URL(request.url)
  const forwardedHost = request.headers.get("x-forwarded-host")
  const host = forwardedHost ?? request.headers.get("host")
  const forwardedProto =
    request.headers.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") || host?.startsWith("127.0.0.1")
      ? "http"
      : protocol.replace(":", ""))
  return host ? `${forwardedProto}://${host}` : origin
}

export async function POST(request: Request) {
  const redirectBase = resolveRedirectBase(request)
  const formData = await request.formData()
  const credential = formData.get("credential")

  if (typeof credential !== "string" || !credential) {
    return NextResponse.redirect(
      `${redirectBase}/?auth_error=Missing+Google+credential`,
      303
    )
  }

  const supabase = await createServerSupabaseClient()
  if (!supabase) {
    return NextResponse.redirect(
      `${redirectBase}/?auth_error=Supabase+not+configured`,
      303
    )
  }

  const { error } = await supabase.auth.signInWithIdToken({
    provider: "google",
    token: credential,
  })

  if (error) {
    return NextResponse.redirect(
      `${redirectBase}/?auth_error=${encodeURIComponent(error.message)}`,
      303
    )
  }

  const cookieStore = await cookies()
  const rawNext = cookieStore.get(NEXT_COOKIE_NAME)?.value
  const decodedNext = rawNext ? decodeURIComponent(rawNext) : null
  const next =
    decodedNext && decodedNext.startsWith("/") && !decodedNext.startsWith("//")
      ? decodedNext
      : "/programs"

  const response = NextResponse.redirect(`${redirectBase}${next}`, 303)
  response.cookies.delete(NEXT_COOKIE_NAME)
  return response
}
