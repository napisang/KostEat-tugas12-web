export const baseline =
  new URLSearchParams(location.search).get("baseline") === "1";
export const money = (n) => "Rp" + n.toLocaleString("id-ID");
export const picture = (d) =>
  "./img/" + d.image + (baseline ? ".png" : ".webp");
export const label = (d) => d.store + " · " + d.zone;
