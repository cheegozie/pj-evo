const REPAIR_KEY = "pjevo_local_repairs";

const readRepairs = () => {
  try {
    const raw = localStorage.getItem(REPAIR_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeRepairs = (repairs) => {
  localStorage.setItem(REPAIR_KEY, JSON.stringify(repairs));
};

const generateTrackingCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
};

export const saveLocalRepairRequest = (payload) => {
  const repairs = readRepairs();
  const repair = {
    _id: `local-${Date.now()}`,
    trackingCode: generateTrackingCode(),
    status: "pending",
    estimatedCost: 0,
    finalCost: 0,
    technicianNotes: "Awaiting diagnostic update from workshop.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...payload,
  };
  repairs.unshift(repair);
  writeRepairs(repairs);
  return repair;
};

export const getLocalRepairByCode = (trackingCode) => {
  const needle = String(trackingCode || "").trim().toUpperCase();
  return readRepairs().find((item) => item.trackingCode === needle) || null;
};

export const getAllLocalRepairs = () => readRepairs();
