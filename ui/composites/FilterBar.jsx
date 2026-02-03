import { Input } from "../primitives";

export default function FilterBar({ value, onChange, placeholder, actions }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-[220px] flex-1">
        <Input value={value} onChange={onChange} placeholder={placeholder} />
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}
