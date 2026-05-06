import client from "prom-client";

const register = new client.Registry();

client.collectDefaultMetrics({
  register,
  prefix: "delicial_",
});

const httpRequestDurationMs = new client.Histogram({
  name: "delicial_http_request_duration_ms",
  help: "HTTP request duration in milliseconds",
  labelNames: ["method", "route", "status_code"],
  buckets: [25, 50, 100, 250, 500, 1000, 2500, 5000],
  registers: [register],
});

const httpRequestsTotal = new client.Counter({
  name: "delicial_http_requests_total",
  help: "Total HTTP requests handled by the API",
  labelNames: ["method", "route", "status_code"],
  registers: [register],
});

const httpErrorsTotal = new client.Counter({
  name: "delicial_http_errors_total",
  help: "Total HTTP responses with 5xx status codes",
  labelNames: ["method", "route", "status_code"],
  registers: [register],
});

export const recordHttpRequest = ({
  method,
  route,
  statusCode,
  durationMs,
}) => {
  const normalizedRoute = route || "unknown";
  const statusCodeLabel = String(statusCode);

  httpRequestsTotal.inc({
    method,
    route: normalizedRoute,
    status_code: statusCodeLabel,
  });

  httpRequestDurationMs.observe(
    {
      method,
      route: normalizedRoute,
      status_code: statusCodeLabel,
    },
    durationMs,
  );

  if (statusCode >= 500) {
    httpErrorsTotal.inc({
      method,
      route: normalizedRoute,
      status_code: statusCodeLabel,
    });
  }
};

export const getMetricsText = () => register.metrics();

export const getMetricsContentType = () => register.contentType;

export const getObservabilitySnapshot = async () => {
  const metricsText = await register.metrics();

  return {
    uptimeSeconds: Math.floor(process.uptime()),
    metricsAvailable: metricsText.length > 0,
  };
};
