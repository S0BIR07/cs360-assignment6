import { MS_PER_HOUR } from "./policy.js";

export function hoursSince(createdAt, nowText) {
  const createdDate = new Date(createdAt);
  const referenceDate = new Date(nowText);

  if (Number.isNaN(createdDate.getTime()) || Number.isNaN(referenceDate.getTime())) {
    return Number.NaN;
  }

  const elapsedHours = (referenceDate.getTime() - createdDate.getTime()) / MS_PER_HOUR;
  return Math.max(0, Math.floor(elapsedHours));
}

export function formatAge(hours) {
  return `${hours}h`;
}