import { Card } from "../primitives";

export default function StatTile({ label, value, icon }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-text-1">{label}</p>
          <p className="text-2xl font-semibold text-text-0">{value}</p>
        </div>
        {icon ? <div className="text-text-1">{icon}</div> : null}
      </div>
    </Card>
  );
}
