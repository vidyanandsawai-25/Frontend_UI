import Link from "next/link";
import type { ReactNode } from "react";
import type { WaterPortalBranding } from "@/types/water-tax.types";
import { Badge } from "@/components/common/Water.Citizen";
import { Droplets, Phone } from "lucide-react";

export function CitizenPortalLayout({
  branding,
  children,
  showPortalButtons = true,
}: {
  branding: WaterPortalBranding;
  children: ReactNode;
  // showPortalButtons: controls visibility of 'Officer Login' and 'Citizen Portal'
  showPortalButtons?: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Central aqua header - replaces previous compact header */}
      <nav className="relative z-20 bg-gradient-to-r from-[#005AA7] via-[#0077B6] to-[#00C6FF] border-b border-blue-400/30 shadow-lg sticky top-0">
        <div className="w-full px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl text-white font-bold">{branding.portalName || "Municipal Corporation"}</h1>
                <p className="text-sm text-white/90">{branding.corporationName || "Water Tax"}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Status badges for larger screens */}
              {/* <div className="hidden md:flex items-center gap-2">
                <Badge variant={branding.systemStatus === "Aqua" ? "success" : "danger"}>{branding.systemStatus}</Badge>
              </div> */}

              {/* Buttons — visible only on landing (controlled by prop) */}
              {showPortalButtons && (
                <>
                  <Link
                    href="/water-tax/officer"
                    className="hidden sm:inline-flex items-center justify-center rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-white/20 hover:border-white/50 transition-all"
                  >
                    Officer Login
                  </Link>

                  <Link
                    href="/water-tax/citizen?view=login"
                    className="hidden sm:inline-flex items-center justify-center rounded-xl bg-white text-[#005AA7] hover:bg-white/90 shadow-lg font-semibold px-4 py-2"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Citizen Portal
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile controls: show status + portal buttons on small screens */}
      <div className="md:hidden bg-gradient-to-r from-[#005AA7] via-[#0077B6] to-[#00C6FF] border-b border-blue-400/20">
        <div className="w-full px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant={branding.systemStatus === "Aqua" ? "success" : "danger"}>
                {branding.systemStatus}
              </Badge>
            </div>

            {showPortalButtons && (
              <div className="flex items-center gap-2">
                <Link
                  href="/water-tax/officer"
                  className="inline-flex items-center justify-center rounded-md border border-white/20 bg-white/8 px-3 py-1 text-sm text-white hover:bg-white/20 transition"
                >
                  Officer
                </Link>
                <Link
                  href="/water-tax/citizen?view=login"
                  className="inline-flex items-center justify-center rounded-md bg-white text-[#005AA7] px-3 py-1 text-sm font-semibold shadow-sm"
                >
                  Citizen
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content fills viewport */}
      <main className="flex-1 min-h-0">{children}</main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-600">
            <div>{branding.corporationName}</div>
            <div>© {new Date().getFullYear()} Water Tax Management</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
