import type { CitizenPortalView } from "@/types/water-tax.types";
import {
  getCitizenLandingData,
  getCitizenSession,
  getCitizenCandidateForSession,
  getSelectedConnection,
} from "./actions";

import {
  CitizenPortalLayout,
  LandingScreen,
  LoginScreen,
  OtpScreen,
  PropertySelectScreen,
  DashboardWrapper,
  PassbookWrapper,
  BillCalculatorWrapper,
  GrievancesWrapper,
  MeterReadingWrapper,
} from "@/components/modules/water-tax/citizen";

export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;

function pickFirst(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function CitizenPortalPage({
  searchParams,
}: {
  // IMPORTANT: treat it as Promise-friendly
  searchParams?: SP | Promise<SP>;
}) {
  const sp = (searchParams ? await searchParams : {}) as SP;

  const view = (pickFirst(sp.view) as CitizenPortalView) ?? "landing";

  const landingData = await getCitizenLandingData();
  const session = await getCitizenSession();
  const candidate = await getCitizenCandidateForSession();
  const selectedConnection = await getSelectedConnection();
  
  const showPortalButtons = view === "landing";

  return (
    <CitizenPortalLayout branding={landingData.branding} showPortalButtons={showPortalButtons}>
      {view === "landing" && <LandingScreen data={landingData} />}
      {view === "login" && <LoginScreen />}
      {view === "otp" && (
        <OtpScreen otpTargetMasked={session?.otpTargetMasked ?? "your contact"} />
      )}
      {view === "select-property" && (
        <PropertySelectScreen connections={candidate?.connections ?? []} />
      )}
      {view === "dashboard" && (
        <DashboardWrapper
          citizenName={candidate?.displayName ?? "Citizen"}
          connections={candidate?.connections ?? []}
        />
      )}
      {view === "passbook" && <PassbookWrapper />}
      {view === "submit-reading" && <MeterReadingWrapper />}
      {view === "grievances" && <GrievancesWrapper />}
      {view === "calculator" && <BillCalculatorWrapper />}
    </CitizenPortalLayout>
  );
}
