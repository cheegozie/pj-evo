import { useQuery } from "@tanstack/react-query";
import { FiBox, FiMail, FiTool, FiTruck } from "react-icons/fi";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import api from "../../api/client";
import StatCard from "../../components/ui/StatCard";
import Card from "../../components/ui/Card";
import Spinner from "../../components/ui/Spinner";
import { formatDate, formatNaira } from "../../utils/format";

const pieColors = ["#C4692A", "#8B3A1A", "#D4A84B", "#9E8572", "#3A1A08"];

const AdminDashboardPage = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const response = await api.get("/dashboard/stats");
      return response.data;
    },
  });

  const { data: recent } = useQuery({
    queryKey: ["admin-recent"],
    queryFn: async () => {
      const response = await api.get("/dashboard/recent");
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-cream">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Revenue" value={formatNaira(stats.totalRevenue)} icon={FiTruck} />
        <StatCard label="Orders" value={stats.totalOrders} icon={FiTruck} />
        <StatCard label="Repairs" value={stats.totalRepairs} icon={FiTool} />
        <StatCard label="Products" value={stats.totalProducts} icon={FiBox} />
        <StatCard label="Unread Messages" value={stats.unreadMessages} icon={FiMail} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-cream">Monthly Revenue</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthlyRevenue || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3A1A08" />
                <XAxis dataKey="month" stroke="#9E8572" />
                <Tooltip
                  contentStyle={{ background: "#1A0A00", border: "1px solid #3A1A08", color: "#F5EDE0" }}
                />
                <Bar dataKey="revenue" fill="#C4692A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-cream">Orders by Status</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.ordersByStatus || []}
                  dataKey="value"
                  nameKey="_id"
                  innerRadius={65}
                  outerRadius={100}
                >
                  {(stats.ordersByStatus || []).map((entry, index) => (
                    <Cell key={entry._id} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#1A0A00", border: "1px solid #3A1A08", color: "#F5EDE0" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-cream">Recent Orders</h3>
          <div className="mt-3 space-y-2">
            {(recent?.recentOrders || []).map((order) => (
              <div key={order._id} className="flex items-center justify-between border-t border-border pt-2 text-sm">
                <div>
                  <p className="text-cream">{order.orderNumber}</p>
                  <p className="text-muted">{order.customer.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-copper">{formatNaira(order.total)}</p>
                  <p className="text-xs text-muted">{formatDate(order.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-cream">Recent Repairs</h3>
          <div className="mt-3 space-y-2">
            {(recent?.recentRepairs || []).map((repair) => (
              <div
                key={repair._id}
                className="flex items-center justify-between border-t border-border pt-2 text-sm"
              >
                <div>
                  <p className="text-cream">{repair.trackingCode}</p>
                  <p className="text-muted">{repair.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="capitalize text-copper">{repair.status}</p>
                  <p className="text-xs text-muted">{formatDate(repair.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboardPage;

