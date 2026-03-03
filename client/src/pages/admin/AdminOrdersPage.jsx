import { Fragment, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/client";
import Card from "../../components/ui/Card";
import { Select } from "../../components/ui/FormControls";
import { formatDate, formatNaira } from "../../utils/format";
import { orderStatuses } from "../../utils/constants";

const AdminOrdersPage = () => {
  const [expandedId, setExpandedId] = useState("");
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const response = await api.get("/orders");
      return response.data.items;
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, orderStatus }) => api.put(`/orders/${id}`, { orderStatus }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-orders"] }),
    onError: (error) => toast.error(error.response?.data?.message || "Update failed"),
  });

  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl text-cream">Orders</h1>
      <Card className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr>
              <th className="px-4 py-3">Order No</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).map((order) => (
              <Fragment key={order._id}>
                <tr
                  className="cursor-pointer border-t border-border hover:bg-surface-2/40"
                  onClick={() => setExpandedId((value) => (value === order._id ? "" : order._id))}
                >
                  <td className="px-4 py-3">{order.orderNumber}</td>
                  <td className="px-4 py-3">{order.customer.name}</td>
                  <td className="px-4 py-3 text-copper">{formatNaira(order.total)}</td>
                  <td className="px-4 py-3">
                    <Select
                      value={order.orderStatus}
                      className="w-36"
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) =>
                        updateMutation.mutate({ id: order._id, orderStatus: event.target.value })
                      }
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-3 text-muted">{formatDate(order.createdAt)}</td>
                </tr>
                {expandedId === order._id ? (
                  <tr className="border-t border-border bg-surface-2/30">
                    <td colSpan={5} className="px-4 py-3">
                      <p className="text-xs uppercase tracking-wide text-muted">Items</p>
                      <ul className="mt-2 space-y-1 text-sm">
                        {order.items.map((item, index) => (
                          <li key={`${order._id}-${index}`}>
                            {item.name} x {item.quantity} - {formatNaira(item.price * item.quantity)}
                          </li>
                        ))}
                      </ul>
                      {order.notes ? <p className="mt-2 text-sm text-muted">Notes: {order.notes}</p> : null}
                    </td>
                  </tr>
                ) : null}
              </Fragment>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default AdminOrdersPage;

