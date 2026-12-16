export const STATUSES = ["Pending", "Confirmed", "Completed"];

export const formatDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const formatTime = (t) =>
  new Date("1970-01-01T" + t).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

export const initials = (name) =>
  name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();