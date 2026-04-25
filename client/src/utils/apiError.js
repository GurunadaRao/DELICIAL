export const getApiErrorMessage = (error, fallback = "Request failed") => {
  if (error?.response) {
    return error.response.data?.error?.message || fallback;
  }

  if (error?.request) {
    return "Network error. Please check your connection.";
  }

  return fallback;
};
