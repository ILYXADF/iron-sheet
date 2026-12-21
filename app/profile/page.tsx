import { AppHeader } from "@/components/app-header"
import { ProfileDashboard } from "@/components/profile/profile-dashboard"

export default function ProfilePage() {
  return (
    <div className="min-h-dvh w-full overflow-x-clip">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl min-w-0 px-3 py-6 pb-16 sm:px-4">
        <ProfileDashboard />
      </main>
    </div>
  )
}
