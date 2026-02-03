const isProd = import.meta.env.PROD;

const emit = (level, event, context) => {
  const payload = {
    ts: new Date().toISOString(),
    event,
    context: context ?? {}
  };
  const sink = console[level] ?? console.log;
  sink(payload);
};

export const log = {
  debug(event, context) {
    if (isProd) {
      return;
    }
    emit("debug", event, context);
  },
  info(event, context) {
    emit("info", event, context);
  },
  warn(event, context) {
    emit("warn", event, context);
  },
  error(event, context) {
    emit("error", event, context);
  }
};
