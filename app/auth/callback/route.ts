import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const { searchParams, origin, protocol } = new URL(request.url)
  const code = searchParams.get("code")
  const nextParam = searchParams.get("next")
  const next =
    nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/programs"

  if (code) {
    const supabase = await createServerSupabaseClient()
    if (supabase) {
      await supabase.auth.exchangeCodeForSession(code)
    }
  }

  const forwardedHost = request.headers.get("x-forwarded-host")
  const host = forwardedHost ?? request.headers.get("host")
  const forwardedProto =
    request.headers.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") || host?.startsWith("127.0.0.1")
      ? "http"
      : protocol.replace(":", ""))

  const redirectBase = host ? `${forwardedProto}://${host}` : origin

  return NextResponse.redirect(`${redirectBase}${next}`)
}
