import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/client";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { formatDate } from "../../utils/format";

const AdminMessagesPage = () => {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["admin-messages"],
    queryFn: async () => {
      const response = await api.get("/contact");
      return response.data;
    },
  });

  const mutation = useMutation({
    mutationFn: ({ id, read }) => api.patch(`/contact/${id}/read`, { read }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-messages"] }),
    onError: () => toast.error("Could not update message status"),
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl text-cream">Messages</h1>
        <Badge label={`${data?.unread || 0} unread`} tone={data?.unread ? "pending" : "default"} />
      </div>
      <div className="space-y-3">
        {(data?.items || []).map((message) => (
          <Card key={message._id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-cream">{message.subject}</h3>
                <p className="text-sm text-muted">
                  {message.name} | {message.email} {message.phone ? `| ${message.phone}` : ""}
                </p>
                <p className="mt-2 text-sm text-muted">{message.message}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted">{formatDate(message.createdAt)}</p>
                <Button
                  variant="ghost"
                  className="mt-3 px-3 py-1 text-xs"
                  onClick={() => mutation.mutate({ id: message._id, read: !message.read })}
                >
                  Mark as {message.read ? "Unread" : "Read"}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminMessagesPage;

