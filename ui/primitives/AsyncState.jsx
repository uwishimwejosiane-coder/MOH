import { Children } from "react";
import LoadingSpinner from "../common/LoadingSpinner.jsx";

export default function AsyncState({
  status,
  error,
  loading,
  empty,
  children
}) {
  if (status === "idle" || status === "loading") {
    return loading ?? (
      <div className="space-y-6">
        <LoadingSpinner />
      </div>
    );
  }

  if (status === "failure") {
    return (
      <div className="space-y-6">
        <p className="text-sm text-amber-200">
          {error?.message || "Something went wrong."}
        </p>
      </div>
    );
  }

  if (status !== "success") {
    return empty ?? null;
  }

  if (empty && Children.count(children) === 0) {
    return empty;
  }

  return <>{children}</>;
}
