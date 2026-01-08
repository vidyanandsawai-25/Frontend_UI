"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type {
  WaterCitizenCandidate,
  CitizenAuthSession,
  WaterCitizenLandingData,
  CitizenLookupKind,
  WaterConnectionSummary,
} from "@/types/water-tax.types";

const SESSION_COOKIE = "wt_citizen_session_id";

async function getCookieStore() {
  // Next 15/16: cookies() is async
  return await cookies();
}

// async function getSessionIdFromCookie(): Promise<string | null> {
//   const store = await getCookieStore();
//   return store.get(SESSION_COOKIE)?.value ?? null;
// }


/** ------------------------------------------------------------------
 * Mock "DB" (replace later with real DB/API)
 * ------------------------------------------------------------------ */

const mockConnections: WaterConnectionSummary[] = [
  {
    connectionId: "CONN-1001",
    consumerNo: "CNS-889900",
    propertyNo: "PROP-11001",
    ownerName: "Rahul Patil",
    addressLine: "Shivaji Nagar, Ward 3",
    ward: "3",
    status: "Active",
  },
  {
    connectionId: "CONN-1002",
    consumerNo: "CNS-889901",
    propertyNo: "PROP-11002",
    ownerName: "Rahul Patil",
    addressLine: "Shivaji Nagar, Ward 3",
    ward: "3",
    status: "Active",
  },
];

const mockCitizens: WaterCitizenCandidate[] = [
  {
    citizenId: "CIT-1",
    displayName: "Rahul Patil",
    mobileMasked: "98XXXXXX12",
    connections: mockConnections, // two properties to trigger your selection step
  },
];

const sessions = new Map<string, CitizenAuthSession>();

/** ------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------ */

function nowIso() {
  return new Date().toISOString();
}

function addMinutesIso(minutes: number) {
  return new Date(Date.now() + minutes * 60_000).toISOString();
}

function isMobileLike(q: string) {
  const digits = q.replace(/\D/g, "");
  return digits.length >= 10;
}

function detectLookupKind(query: string): CitizenLookupKind {
  const q = query.trim();
  if (!q) return "unknown";
  if (isMobileLike(q)) return "mobile";
  if (/^cns[-\s]?\d+/i.test(q)) return "consumerNo";
  if (/^prop[-\s]?\d+/i.test(q)) return "propertyNo";
  if (q.length >= 3) return "name";
  return "unknown";
}

function maskTarget(query: string, kind: CitizenLookupKind): string {
  if (kind === "mobile") {
    const digits = query.replace(/\D/g, "");
    const last2 = digits.slice(-2);
    return `${digits.slice(0, 2)}XXXXXX${last2}`;
  }
  return "your registered contact";
}

async function getSessionIdFromCookie(): Promise<string | null> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value ?? null;
}


export async function getCitizenLandingData(): Promise<WaterCitizenLandingData> {
  return {
    branding: {
      corporationName: "Municipal Corporation",
      portalName: "AquaFlow Portal",
      versionTag: "v2.0 Aqua",
      systemStatus: "Aqua",
    },
    heroKicker: "Next-Gen Water Management System",
    heroTitleLine1: "Transform Your",
    heroTitleAccent: "Water Services",
    heroTitleLine3: "Experience",
    heroDescription:
      "Seamlessly manage water connections, pay bills instantly, and track everything in real-time.",
    stats: [
      { label: "Citizens Served", value: "50,000+", hint: "Registered users" },
      { label: "Connections", value: "2,000+", hint: "Active connections" },
      { label: "Avg Resolution", value: "2 Days", hint: "Grievances" },
      { label: "SLA Compliance", value: "5/5", hint: "Service rating" },
    ],
  };
}

export async function getCitizenSession() {
  const sid = await getSessionIdFromCookie();
  if (!sid) return null;
  return sessions.get(sid) ?? null;
}


export async function clearCitizenSession(): Promise<void> {
  const sid = getSessionIdFromCookie();
  if (sid) sessions.delete(sid);
  const store = await cookies();
store.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });

  revalidatePath("/water-tax/citizen");
  redirect("/water-tax/citizen?view=login");
}

/** ------------------------------------------------------------------
 * Actions: login → send otp
 * ------------------------------------------------------------------ */

export async function sendOtpAction(formData: FormData): Promise<void> {
  const query = String(formData.get("query") ?? "").trim();
  if (!query) redirect("/water-tax/citizen?view=login&err=missing");

  const lookupKind = detectLookupKind(query);

  // demo: pick first citizen always; in real: search DB by query
  const citizen = mockCitizens[0];

  const sessionId = String(Date.now());
  const otp = "123456"; // demo; generate real random OTP later
  const session: CitizenAuthSession = {
    sessionId,
    lookupQuery: query,
    lookupKind,
    otpTargetMasked: maskTarget(query, lookupKind),
    otp,
    otpExpiresAtIso: addMinutesIso(5),
    citizenId: citizen.citizenId,
  };

  sessions.set(sessionId, session);
  const store = await cookies();
store.set(SESSION_COOKIE, sessionId, { path: "/", httpOnly: true });


  revalidatePath("/water-tax/citizen");
  redirect("/water-tax/citizen?view=otp");
}

/**
 * Server action variant returning a structured result for client-side callers
 * Useful for dashboard-style client components which want a JSON result
 */
export async function sendOtpApi(query: string) {
  const q = String(query ?? "").trim();
  if (!q) return { success: false, error: "missing_query" };

  const lookupKind = detectLookupKind(q);
  const citizen = mockCitizens[0];

  const sessionId = String(Date.now());
  const otp = "123456";
  const session: CitizenAuthSession = {
    sessionId,
    lookupQuery: q,
    lookupKind,
    otpTargetMasked: maskTarget(q, lookupKind),
    otp,
    otpExpiresAtIso: addMinutesIso(5),
    citizenId: citizen.citizenId,
  };

  sessions.set(sessionId, session);
  const store = await cookies();
  store.set(SESSION_COOKIE, sessionId, { path: "/", httpOnly: true });

  return { success: true, otpTargetMasked: session.otpTargetMasked, sessionId };
}

/** ------------------------------------------------------------------
 * Actions: otp verify → maybe select property → dashboard
 * ------------------------------------------------------------------ */

export async function verifyOtpAction(formData: FormData): Promise<void> {
  const otp = String(formData.get("otp") ?? "").trim();

  const sid = getSessionIdFromCookie();
  if (!sid) redirect("/water-tax/citizen?view=login&err=session");

  const session = sessions.get(sid);
  if (!session) redirect("/water-tax/citizen?view=login&err=session");

  const expired = new Date(session.otpExpiresAtIso).getTime() < Date.now();
  if (expired) redirect("/water-tax/citizen?view=login&err=otp_expired");

  if (otp !== session.otp) redirect("/water-tax/citizen?view=otp&err=otp_invalid");

  // find citizen + connections
  const citizen = mockCitizens.find((c) => c.citizenId === session.citizenId);
  const connections = citizen?.connections ?? [];

  const requireSelection =
    session.lookupKind === "mobile" && connections.length > 1;

  if (requireSelection) {
    revalidatePath("/water-tax/citizen");
    redirect("/water-tax/citizen?view=select-property");
  }

  // auto-select first connection
  const first = connections[0];
  if (first) {
    session.selectedConnectionId = first.connectionId;
    sessions.set(sid, session);
  }

  revalidatePath("/water-tax/citizen");
  redirect("/water-tax/citizen?view=dashboard");
}

/**
 * Server action variant returning a structured result for client-side callers
 */
export async function verifyOtpApi(otp: string) {
  const sid = await getSessionIdFromCookie();
  if (!sid) return { success: false, error: "no_session" };

  const session = sessions.get(sid);
  if (!session) return { success: false, error: "invalid_session" };

  const expired = new Date(session.otpExpiresAtIso).getTime() < Date.now();
  if (expired) return { success: false, error: "otp_expired" };

  if (String(otp ?? "").trim() !== session.otp) return { success: false, error: "otp_invalid" };

  const citizen = mockCitizens.find((c) => c.citizenId === session.citizenId);
  const connections = citizen?.connections ?? [];

  const requireSelection = session.lookupKind === "mobile" && connections.length > 1;

  // auto-select first connection if single
  if (!requireSelection) {
    const first = connections[0];
    if (first) {
      session.selectedConnectionId = first.connectionId;
      sessions.set(sid, session);
    }
  }

  return { success: true, requireSelection, connections, selectedConnectionId: session.selectedConnectionId ?? null };
}

export async function selectPropertyAction(formData: FormData): Promise<void> {
  const connectionId = String(formData.get("connectionId") ?? "").trim();

  const sid = getSessionIdFromCookie();
  if (!sid) redirect("/water-tax/citizen?view=login&err=session");

  const session = sessions.get(sid);
  if (!session) redirect("/water-tax/citizen?view=login&err=session");

  if (!connectionId) redirect("/water-tax/citizen?view=select-property&err=missing");

  session.selectedConnectionId = connectionId;
  sessions.set(sid, session);

  revalidatePath("/water-tax/citizen");
  redirect("/water-tax/citizen?view=dashboard");
}

/** ------------------------------------------------------------------
 * Read helpers for SSR screens
 * ------------------------------------------------------------------ */

export async function getCitizenCandidateForSession(): Promise<WaterCitizenCandidate | null> {
  const session = await getCitizenSession();
  if (!session?.citizenId) return null;
  return mockCitizens.find((c) => c.citizenId === session.citizenId) ?? null;
}

export async function getSelectedConnection(): Promise<WaterConnectionSummary | null> {
  const session = await getCitizenSession();
  if (!session?.selectedConnectionId) return null;

  const citizen = await getCitizenCandidateForSession();
  return citizen?.connections.find((c) => c.connectionId === session.selectedConnectionId) ?? null;
}
