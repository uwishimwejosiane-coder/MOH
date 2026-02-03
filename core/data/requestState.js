const STATUS = {
  idle: "idle",
  loading: "loading",
  success: "success",
  failure: "failure"
};

export function idle() {
  return { status: STATUS.idle, data: null, error: null };
}

export function loading() {
  return { status: STATUS.loading, data: null, error: null };
}

export function success(data) {
  return { status: STATUS.success, data, error: null };
}

export function failure(error) {
  return { status: STATUS.failure, data: null, error };
}
