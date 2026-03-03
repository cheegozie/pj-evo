import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/FormControls";
import Badge from "../../components/ui/Badge";
import StatusTimeline from "../../components/ui/StatusTimeline";
import { formatNaira } from "../../utils/format";
import { getLocalRepairByCode } from "../../utils/localRepairStore";

const RepairTrackPage = () => {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get("code") || "");
  const [repair, setRepair] = useState(null);
  const [loading, setLoading] = useState(false);

  const track = async (value) => {
    if (!value) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/repairs/track/${value}`);
      setRepair(data.repair);
    } catch (error) {
      const localRepair = getLocalRepairByCode(value);
      if (localRepair) {
        setRepair(localRepair);
      } else {
        setRepair(null);
        toast.error(error.response?.data?.message || "Tracking code not found");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (code) {
      track(code);
    }
  }, []);

  return (
    <PageTransition className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Track Repair | PJ EVO TECH</title>
      </Helmet>
      <h1 className="font-display text-5xl text-cream">Track Repair</h1>
      <p className="mt-2 text-sm text-muted">Enter your 8-character tracking code.</p>

      <Card className="mt-8">
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            track(code.trim().toUpperCase());
          }}
        >
          <Input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="e.g. AB12CD34"
            className="uppercase"
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Track"}
          </Button>
        </form>
      </Card>

      {repair ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-cream">{repair.trackingCode}</h2>
              <Badge label={repair.status} tone={repair.status} />
            </div>
            <p className="mt-2 text-sm text-muted capitalize">
              {repair.deviceType} - {repair.deviceBrand} {repair.deviceModel}
            </p>
            <p className="mt-3 text-sm text-muted">
              Estimated Cost: <span className="text-cream">{formatNaira(repair.estimatedCost)}</span>
            </p>
            {repair.technicianNotes ? (
              <p className="mt-3 rounded-md bg-surface-2 p-3 text-sm text-muted">
                Technician Notes: {repair.technicianNotes}
              </p>
            ) : null}
          </Card>
          <Card>
            <h3 className="mb-4 text-lg font-semibold text-cream">Status Timeline</h3>
            <StatusTimeline currentStatus={repair.status} />
          </Card>
        </div>
      ) : null}
    </PageTransition>
  );
};

export default RepairTrackPage;

