export type LeadItem = {
  id: number;
  phone: string;
  messenger: string | null;
  objectType: string;
  length: number;
  drainage: string;
  problem: string | null;
  soil: string | null;
  location: string | null;
  estimateMin: number;
  estimateMax: number;
  status: string;
  managerNote: string | null;
  createdAt: string | null;
};

export const LEAD_STATUSES: { value: string; label: string }[] = [
  { value: "new", label: "Новая" },
  { value: "contacted", label: "Связались" },
  { value: "measured", label: "Замер" },
  { value: "contract", label: "Договор" },
  { value: "done", label: "Завершена" },
  { value: "archived", label: "Архив" },
];
