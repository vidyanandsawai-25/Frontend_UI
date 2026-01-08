"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Droplets, Waves, ArrowLeft } from "lucide-react";
import { WaterWaves, FloatingBubbles, WaterParticles } from "./WaterTheme";
import { verifyOtpAction, clearCitizenSession } from "@/app/water-tax/citizen/actions";
import { Card } from "@/components/common/Water.Citizen";
import { OtpInputBoxes } from "../OtpInputBoxes";
import { OtpTimerAndResend } from "../OtpTimerAndResend";

// NOTE: This is a client component because it handles OTP input and timers.
// The visual structure matches the Login screen (glass card, droplet logo,
// badges) to provide a consistent UX. Data-write actions (`verifyOtpAction`)
// are server actions invoked on form submit.

export function OtpScreen({ otpTargetMasked }: { otpTargetMasked: string }) {
  const [otpValue, setOtpValue] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await verifyOtpAction(formData);
  };

  const handleChangeQuery = async () => {
    await clearCitizenSession();
  };

  return (
    <section className="relative overflow-hidden min-h-screen">
      {/* Layered background to match Login visuals */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-cyan-800 to-teal-700" />
      <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_10%_20%,rgba(255,255,255,.06),transparent_20%),radial-gradient(circle_at_85%_30%,rgba(255,255,255,.04),transparent_30%)]" />

      {/* Water theme animated layers (client-only) */}
      <WaterParticles count={18} />
      <FloatingBubbles count={10} />
      <WaterWaves />

      {/* Decorative large orbs */}
      <div className="absolute -left-40 -top-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-600/10 to-cyan-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -right-40 top-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-500/8 to-pink-400/8 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-10 min-h-screen flex flex-col">
        <Link
          href="/water-tax/citizen"
          className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="flex-1 flex items-center justify-center mt-8">
          {/* Glass card: visually consistent with LoginScreen */}
          <Card className="p-8 shadow-2xl bg-white/10 backdrop-blur-2xl border border-white/20 relative overflow-hidden w-full max-w-md">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />

            <div className="text-center mb-8 relative">
              {/* Droplet logo & title */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-block relative mb-6"
              >
                <div className="relative w-24 h-24">
                  <motion.div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 blur-xl" animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.9, 0.6] }} transition={{ duration: 2, repeat: Infinity }} />
                  <div className="relative w-full h-full bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-2xl">
                    <Droplets className="w-12 h-12 text-white" />
                  </div>
                </div>
              </motion.div>

              <h1 className="text-2xl font-semibold text-white mb-1">Water Tax Management</h1>
              <p className="text-sm text-white/80">Municipal Corporation Portal</p>

              <div className="flex items-center justify-center gap-2 mt-4">
                <motion.span className="px-3 py-1 bg-gradient-to-r from-green-400/30 to-emerald-400/30 backdrop-blur-sm text-green-100 rounded-full text-xs border border-green-300/30" animate={{ boxShadow: ["0 0 10px rgba(34,197,94,0.3)", "0 0 20px rgba(34,197,94,0.5)", "0 0 10px rgba(34,197,94,0.3)"] }} transition={{ duration: 2, repeat: Infinity }}>🌊 System Online</motion.span>
                <span className="px-3 py-1 bg-blue-400/20 backdrop-blur-sm text-blue-100 rounded-full text-xs border border-blue-300/30">v2.0 Aqua</span>
              </div>
            </div>

            {/* OTP success + inputs */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
              <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4 mb-2">
                <p className="text-green-100 text-sm text-center">✅ OTP sent successfully to {otpTargetMasked}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <label className="block text-sm mb-3 text-cyan-100 font-medium text-center">Enter OTP</label>
                  <OtpInputBoxes onComplete={setOtpValue} />
                  <input type="hidden" name="otp" value={otpValue} />
                  <div className="mt-3 flex items-center justify-center">
                    <OtpTimerAndResend initialSeconds={30} />
                  </div>
                </div>

                <button type="submit" disabled={otpValue.length !== 6} className="w-full bg-gradient-to-r from-green-500 via-teal-500 to-emerald-500 text-white py-2.5 rounded-lg font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  <Waves className="w-4 h-4 inline-block mr-2" /> Verify &amp; Login
                </button>

                <button type="button" onClick={handleChangeQuery} className="w-full text-white/70 hover:text-white hover:bg-white/10 py-2 rounded-lg transition-colors">
                  <ArrowLeft className="w-4 h-4 inline-block mr-2" /> Change Search Query
                </button>
              </form>
            </motion.div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <div className="flex justify-between text-xs text-cyan-100">
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1"><Droplets className="w-3 h-3" /> Need Help?</a>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1"><Waves className="w-3 h-3" /> Register New</a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
