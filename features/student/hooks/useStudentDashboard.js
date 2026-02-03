import { useEffect, useState } from "react";
import { idle, loading, success, failure } from "../../../core/data/requestState.js";
import { normalizeAppError } from "../../../core/errors/appError.js";
import { getDashboardSummary } from "../services";

export function useStudentDashboard() {
  const [state, setState] = useState(idle());

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setState(loading());
      try {
        const data = await getDashboardSummary();
        if (!cancelled) {
          setState(success(data));
        }
      } catch (err) {
        if (!cancelled) {
          setState(failure(normalizeAppError(err)));
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = () => {
    setState(loading());
    getDashboardSummary()
      .then((data) => setState(success(data)))
      .catch((err) => setState(failure(normalizeAppError(err))));
  };

  return { state, refresh };
}
