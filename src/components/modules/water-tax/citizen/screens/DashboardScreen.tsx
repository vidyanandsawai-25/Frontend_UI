import type { WaterConnectionSummary } from "@/types/water-tax.types";
import { Card } from "@/components/common/Water.Citizen";

export function DashboardScreen({
  citizenName,
  selectedConnection,
}: {
  citizenName: string;
  selectedConnection: WaterConnectionSummary | null;
}) {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-4">
        <div>
          <div className="text-3xl font-bold text-gray-900">Welcome, {citizenName}</div>
          <div className="text-gray-600 mt-1">Citizen Water Tax Dashboard</div>
        </div>

        <Card className="bg-white border border-gray-200">
          <div className="font-semibold text-gray-900">Selected Connection</div>
          {selectedConnection ? (
            <div className="mt-2 text-sm text-gray-700">
              <div>Consumer No: <span className="font-medium">{selectedConnection.consumerNo}</span></div>
              <div>Property No: <span className="font-medium">{selectedConnection.propertyNo}</span></div>
              <div>Address: <span className="font-medium">{selectedConnection.addressLine}</span></div>
            </div>
          ) : (
            <div className="mt-2 text-sm text-gray-600">No connection selected.</div>
          )}
        </Card>

        <Card className="bg-white border border-gray-200">
          Next: we will add your real dashboard widgets (dues, bill history, payments, grievances, etc.).
        </Card>
      </div>
    </section>
  );
}
