import { useEffect, useState } from "react";
import { idle, loading, success, failure } from "../../../core/data/requestState.js";
import { normalizeAppError } from "../../../core/errors/appError.js";
import { listCourses } from "../services";

export function useStudentCourses() {
  const [state, setState] = useState(idle());

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setState(loading());
      try {
        const data = await listCourses();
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

  return { state };
}
