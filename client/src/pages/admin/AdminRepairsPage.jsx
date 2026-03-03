import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/client";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/FormControls";
import { formatDate } from "../../utils/format";
import { repairStatusFlow } from "../../utils/constants";

const AdminRepairsPage = () => {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState({
    status: "pending",
    technicianNotes: "",
    estimatedCost: "",
    finalCost: "",
  });

  const { data } = useQuery({
    queryKey: ["admin-repairs"],
    queryFn: async () => {
      const response = await api.get("/repairs");
      return response.data.items;
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => api.put(`/repairs/${id}`, payload),
    onSuccess: () => {
      toast.success("Repair updated");
      queryClient.invalidateQueries({ queryKey: ["admin-repairs"] });
      setSelected(null);
    },
    onError: (error) => toast.error(error.response?.data?.message || "Update failed"),
  });

  const openModal = (repair) => {
    setSelected(repair);
    setEditData({
      status: repair.status,
      technicianNotes: repair.technicianNotes || "",
      estimatedCost: repair.estimatedCost || "",
      finalCost: repair.finalCost || "",
    });
  };

  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl text-cream">Repairs</h1>
      <Card className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr>
              <th className="px-4 py-3">Tracking</th>
              <th className="px-4 py-3">Device</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).map((repair) => (
              <tr
                key={repair._id}
                className="cursor-pointer border-t border-border hover:bg-surface-2/40"
                onClick={() => openModal(repair)}
              >
                <td className="px-4 py-3 text-copper">{repair.trackingCode}</td>
                <td className="px-4 py-3 capitalize">
                  {repair.deviceType} - {repair.deviceBrand}
                </td>
                <td className="px-4 py-3">{repair.customerName}</td>
                <td className="px-4 py-3">
                  <Badge label={repair.status} tone={repair.status} />
                </td>
                <td className="px-4 py-3 text-muted">{formatDate(repair.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} title="Repair Details">
        {selected ? (
          <div className="space-y-4">
            <p className="text-sm text-muted">
              <span className="text-cream">{selected.customerName}</span> | {selected.customerPhone} |{" "}
              {selected.customerEmail}
            </p>
            <p className="rounded-md bg-surface-2 p-3 text-sm text-muted">{selected.issueDescription}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                value={editData.status}
                onChange={(event) => setEditData((prev) => ({ ...prev, status: event.target.value }))}
              >
                {repairStatusFlow.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
              <Input
                type="number"
                placeholder="Estimated Cost"
                value={editData.estimatedCost}
                onChange={(event) =>
                  setEditData((prev) => ({ ...prev, estimatedCost: event.target.value }))
                }
              />
              <Input
                type="number"
                placeholder="Final Cost"
                value={editData.finalCost}
                onChange={(event) => setEditData((prev) => ({ ...prev, finalCost: event.target.value }))}
                className="sm:col-span-2"
              />
            </div>
            <Textarea
              rows={4}
              placeholder="Technician Notes"
              value={editData.technicianNotes}
              onChange={(event) =>
                setEditData((prev) => ({ ...prev, technicianNotes: event.target.value }))
              }
            />
            <Button
              onClick={() =>
                updateMutation.mutate({
                  id: selected._id,
                  payload: {
                    status: editData.status,
                    technicianNotes: editData.technicianNotes,
                    estimatedCost: Number(editData.estimatedCost) || 0,
                    finalCost: Number(editData.finalCost) || 0,
                  },
                })
              }
              disabled={updateMutation.isPending}
            >
              Save Changes
            </Button>
          </div>
        ) : null}
      </Modal>
    </div>
  );
};

export default AdminRepairsPage;

