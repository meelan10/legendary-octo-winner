export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:4000"
).replace(/\/$/, "");

export const apiRequest = async (path, options = {}) => {
  const headers = new Headers(options.headers);

  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an invalid response");
  }

  if (!response.ok || data.success === false) {
    throw new Error(data.message || "The request could not be completed");
  }

  return data;
};

export const getImageUrl = (image) => {
  if (!image || /^https?:\/\//i.test(image) || image.startsWith("data:")) {
    return image;
  }

  return `${API_URL}/images/${image}`;
};
