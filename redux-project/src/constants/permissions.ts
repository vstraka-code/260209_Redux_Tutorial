export const canEditDeleteAdd = (role?: UserRole) =>
  role === "owner" || role === "admin";

export const canFetch = (role?: UserRole) =>
  role === "admin";

// guest: "guest", // can do nothing, just look
// owner: "owner", // can add, edit, delete
// admin: "admin", // can view/fetch, add, edit, delete