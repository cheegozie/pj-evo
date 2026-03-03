import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import api from "../../api/client";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { formatDate, formatNaira } from "../../utils/format";
import { getLocalRepairByCode } from "../../utils/localRepairStore";

const RepairReceiptPage = () => {
  const { trackingCode } = useParams();
  const [repair, setRepair] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get(`/repairs/track/${trackingCode}`);
        setRepair(data.repair);
      } catch {
        const localRepair = getLocalRepairByCode(trackingCode);
        setRepair(localRepair);
      }
    };
    fetchData();
  }, [trackingCode]);

  return (
    <PageTransition className="mx-auto max-w-3xl px-4 py-10 print:max-w-full print:p-0">
      <Helmet>
        <title>Repair Receipt | PJ EVO TECH</title>
      </Helmet>
      <Card className="print:border-none print:bg-white print:text-black">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-4xl text-cream print:text-black">Repair Receipt</h1>
            <p className="text-sm text-muted print:text-gray-700">PJ EVO TECH</p>
          </div>
          <Button onClick={() => window.print()} className="print:hidden">
            Print
          </Button>
        </div>

        {repair ? (
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-muted">Tracking Code:</span>{" "}
              <span className="text-copper print:text-black">{repair.trackingCode}</span>
            </p>
            <p>
              <span className="text-muted">Customer:</span> {repair.customerName}
            </p>
            <p>
              <span className="text-muted">Email:</span> {repair.customerEmail}
            </p>
            <p>
              <span className="text-muted">Phone:</span> {repair.customerPhone}
            </p>
            <p>
              <span className="text-muted">Device:</span> {repair.deviceType} - {repair.deviceBrand}{" "}
              {repair.deviceModel}
            </p>
            <p>
              <span className="text-muted">Issue:</span> {repair.issueDescription}
            </p>
            <p>
              <span className="text-muted">Estimated Cost:</span> {formatNaira(repair.estimatedCost)}
            </p>
            <p>
              <span className="text-muted">Received On:</span> {formatDate(repair.createdAt)}
            </p>
            <div className="pt-2">
              <Badge label={repair.status} tone={repair.status} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Receipt not found for this tracking code.</p>
        )}
      </Card>
    </PageTransition>
  );
};

export default RepairReceiptPage;

