export const formatRecord = ({ wins = 0, losses = 0 } = {}) => `${wins}-${losses}`;

export const formatLabel = (value = "") =>
  String(value)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
