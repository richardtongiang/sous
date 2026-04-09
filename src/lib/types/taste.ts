export type TastePreferences = {
  heat: number;
  sweetness: number;
  acidity: number;
  richness: number;
  herbForward: number;
};

export const defaultTastePreferences: TastePreferences = {
  heat: 3,
  sweetness: 3,
  acidity: 3,
  richness: 3,
  herbForward: 3,
};
