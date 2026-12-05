export const getErrorMessage = (error) =>
  error.response?.data?.message || "Can't reach the server. Please try again.";