import { cookies } from "next/headers";
import OtpVerification from "@/src/components/OtpVerification";
import AdminShell from "@/src/components/AdminShell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const isVerified = cookieStore.has("admin_2fa_verified");
  const pendingOtp = cookieStore.get("admin_otp_pending");

  // If not verified, show OTP screen
  // We utilize AdminShell only if verified
  if (!isVerified) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-6">
        <OtpVerification />
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
