import Link from "next/link";
import type { WaterCitizenLandingData } from "@/types/water-tax.types";
import { Card } from "@/components/common/Water.Citizen";
import {
  FileText,
  Plus,
  CreditCard,
  MessageCircle,
  Users,
  CheckCircle2,
  TrendingDown,
  Award,
  Droplets,
  Phone,
  Rocket,
  Search,
  ArrowRight,
} from "lucide-react";

/**
 * Landing Screen - Server Component
 * Follows Dashboard pattern: server-side rendering only
 * No client-side animations or state
 */
export function LandingScreen({ data }: { data: WaterCitizenLandingData }) {
  // Pre-calculate stats on server (like Dashboard)
  const stats = [
    { label: "Active Connection", value: "50000+", icon: Users, gradient: "from-blue-500 to-cyan-500", iconBg: "bg-blue-100", iconText: "text-blue-600" },
    { label: "Bills Paid", value: "2000+", icon: CheckCircle2, gradient: "from-green-500 to-emerald-500", iconBg: "bg-green-100", iconText: "text-green-600" },
    { label: "Avg. Processing", value: "2 Days", icon: TrendingDown, gradient: "from-orange-500 to-amber-500", iconBg: "bg-orange-100", iconText: "text-orange-600" },
    { label: "Satisfaction", value: "4.8/5", icon: Award, gradient: "from-purple-500 to-pink-500", iconBg: "bg-purple-100", iconText: "text-purple-600" },
  ];

  const quickServices = [
    { icon: FileText, title: "Check Connections", description: "View your connections", bgGradient: "from-blue-50 to-cyan-50", iconColor: "text-blue-600", borderColor: "border-blue-200" },
    { icon: Plus, title: "New Water Connection", description: "Apply without login", bgGradient: "from-green-50 to-emerald-50", iconColor: "text-green-600", borderColor: "border-green-200", badge: "New" },
    { icon: CreditCard, title: "Pay Bills", description: "Quick bill payment", bgGradient: "from-orange-50 to-amber-50", iconColor: "text-orange-600", borderColor: "border-orange-200" },
    { icon: MessageCircle, title: "Raise Grievance", description: "Report an issue", bgGradient: "from-rose-50 to-pink-50", iconColor: "text-rose-600", borderColor: "border-rose-200" },
  ];

  return (
    // NOTE: This component is rendered inside `CitizenPortalLayout` which
    // provides the global header and footer. Keep the landing content
    // constrained to the layout `main` area so header/footer remain visible.
    <section className="relative overflow-hidden">
      {/*
        Background shapes are positioned absolutely within this component's
        area (not fixed to the viewport). This prevents the background from
        overlapping the layout header/footer provided by
        `CitizenPortalLayout`.
      */}
      <div className="absolute inset-0 z-0 bg-[#EBF3FA] pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl" />
      </div>

      {/* MOBILE (<= lg) */}
      <div className="relative block lg:hidden">
        <MobileLanding data={data} stats={stats} quickServices={quickServices} />
      </div>

      {/* DESKTOP (>= lg) */}
      <div className="relative hidden lg:block">
        <DesktopLanding data={data} stats={stats} quickServices={quickServices} />
      </div>
    </section>
  );
}

/** ---------------------------
 * MOBILE layout
 * -------------------------- */
/**
 * MobileLanding
 * - Rendered inside CitizenPortalLayout > main
 * - Keep this component stateless and server-rendered so API calls can be
 *   introduced in the parent page or actions when integrating backend.
 */
function MobileLanding({
  data,
  stats,
  quickServices
}: {
  data: WaterCitizenLandingData;
  stats: any[];
  quickServices: any[];
}) {
  return (
    // `z-10` ensures content sits above the decorative background shapes.
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 flex flex-col">
      {/* Hero */}
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-full mb-6 border-2 border-blue-200 shadow-lg">
          ✨ <span className="font-semibold text-sm">{data.heroKicker}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl text-gray-900 mb-4 leading-tight font-bold">
          {data.heroTitleLine1}
          <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
            {data.heroTitleAccent}
          </span>
          {data.heroTitleLine3}
        </h1>

        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          {data.heroDescription}
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/water-tax/citizen?view=login"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl shadow-xl font-semibold transition-all"
          >
            <Rocket className="w-5 h-5" />
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/water-tax/citizen?view=login"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-blue-300 text-blue-700 hover:bg-blue-50 rounded-xl transition-all font-medium"
          >
            <Search className="w-5 h-5" />
            Track Application
          </Link>
        </div>
      </div>

      {/* Stats Grid - Mobile (re-uses Dashboard card style) */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className={`w-12 h-12 mx-auto mb-3 ${stat.iconBg} rounded-2xl flex items-center justify-center`}>
              <stat.icon className={`w-6 h-6 ${stat.iconText}`} />
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-600 font-medium mt-1">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Welcome card */}
      <div className="mt-8">
        <Card className="rounded-3xl bg-white backdrop-blur border-2 border-blue-100 shadow-2xl p-6">
          <div className="flex items-center gap-4 pb-4 border-b-2 border-blue-100">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Droplets className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl text-gray-900 font-bold">Welcome!</h3>
              <p className="text-sm text-gray-600">Quick Services</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 mt-4">
            {quickServices.map((service, index) => (
              <Link key={index} href="/water-tax/citizen?view=login">
                <div className={`p-4 bg-gradient-to-br ${service.bgGradient} rounded-xl cursor-pointer border-2 ${service.borderColor} hover:shadow-lg transition-shadow flex items-center gap-3`}>
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-md">
                    <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 font-semibold">{service.title}</p>
                    <p className="text-xs text-gray-600">{service.description}</p>
                  </div>
                  {service.badge && (
                    <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-semibold">
                      {service.badge}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/** ---------------------------
 * DESKTOP layout
 * -------------------------- */
/**
 * DesktopLanding
 * - Larger layout with two-column hero and quick actions card
 * - Keep visual structure separate from data fetching so backend
 *   integration can provide `data` via server actions.
 */
function DesktopLanding({
  data,
  stats,
  quickServices
}: {
  data: WaterCitizenLandingData;
  stats: any[];
  quickServices: any[];
}) {
  return (
    // Top padding keeps content visually separated from sticky header
    <div className="relative z-10 pt-16 pb-24 px-6 sm:px-8 lg:px-12">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center px-[30px]">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-full mb-6 border-2 border-blue-200 shadow-lg">
              ✨ <span className="font-semibold">{data.heroKicker}</span>
            </div>

            <h1 className="text-5xl md:text-7xl text-gray-900 mb-6 leading-tight font-bold">
              {data.heroTitleLine1}
              <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                {data.heroTitleAccent}
              </span>
              {data.heroTitleLine3}
            </h1>

            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {data.heroDescription}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/water-tax/citizen?view=login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl shadow-xl text-lg font-semibold transition-all"
              >
                <Rocket className="w-5 h-5" />
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/water-tax/citizen?view=login"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-blue-300 text-blue-700 hover:bg-blue-50 rounded-xl text-lg font-medium transition-all"
              >
                <Search className="w-5 h-5" />
                Track Application
              </Link>
            </div>

            {/* Stats Grid (like Dashboard) */}
            <div className="grid grid-cols-4 gap-4 mt-12">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <div className={`w-12 h-12 mx-auto mb-3 ${stat.iconBg} rounded-2xl flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconText}`} />
                  </div>
                  <div className="text-center">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600 font-medium mt-1">{stat.label}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right - Welcome Card */}
          <div className="relative">
            <Card className="relative bg-white rounded-3xl shadow-2xl p-8 border-2 border-blue-100">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4 pb-6 border-b-2 border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Droplets className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl text-gray-900 font-bold">Welcome!</h3>
                    <p className="text-gray-600">Quick Services</p>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-2 gap-3">
                  {quickServices.map((service, index) => (
                    <Link key={index} href="/water-tax/citizen?view=login">
                      <div className={`p-4 bg-gradient-to-br ${service.bgGradient} rounded-xl cursor-pointer border-2 ${service.borderColor} hover:shadow-xl transition-shadow`}>
                        <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-2 shadow-md">
                          <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                        </div>
                        <p className="text-sm text-gray-900 font-semibold">{service.title}</p>
                        {service.badge && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-green-500 text-white text-[10px] rounded-full font-semibold">
                            {service.badge}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
