import Card from "./Card";

const StatCard = ({ label, value, icon: Icon }) => {
  return (
    <Card className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-2xl font-semibold text-cream">{value}</p>
      </div>
      {Icon ? (
        <div className="rounded-lg bg-sienna/20 p-3 text-copper">
          <Icon className="text-xl" />
        </div>
      ) : null}
    </Card>
  );
};

export default StatCard;

