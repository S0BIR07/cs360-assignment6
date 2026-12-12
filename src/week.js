import { MS_PER_HOUR, OVERDUE_HOURS } from "./policy.js";

export function isOverdueFor(createdAt, nowText, status) {
  if (status === "done") {
    return false;
  }

  const a = new Date(createdAt);
  const b = new Date(nowText);

  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) {
    return false;
  }

  return (b.getTime() - a.getTime()) / MS_PER_HOUR >= OVERDUE_HOURS;
}