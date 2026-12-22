

import { workItems, teamMembers } from "../toolkit/data.js";

// Server stores serialized JSON text, just like a real backend
let db = JSON.stringify({ items: workItems, users: teamMembers });

const randomDelay = () => {
  const min = 50;
  const max = 250;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const respond = (status, body) => ({
  ok: status >= 200 && status < 300,
  status,
  async json() {
    // Deep clone prevents client code from mutating internal objects
    return JSON.parse(JSON.stringify(body));
  }
});

// Allowed state transitions for PATCH validation
const ALLOWED_TRANSITIONS = {
  New: ["Active"],
  Active: ["Resolved", "New"],
  Resolved: ["Closed", "Active"],
  Closed: ["Active"]
};

const canTransition = (currentState, nextState) => {
  if (currentState === nextState) return true;
  return (ALLOWED_TRANSITIONS[currentState] ?? []).includes(nextState);
};

const parseJsonBody = (rawBody) => {
  try {
    return { data: JSON.parse(rawBody), error: null };
  } catch {
    return { data: null, error: "Request body must be valid JSON" };
  }
};

// _______________
// -------------
export const fakeFetch = async (path, options = {}) => {
  await sleep(randomDelay());

  const { method = "GET", body } = options;
  const [, resource, rawId] = path.split("/");

  // Parse ID once at the edge; treat non-numeric IDs as 400 Bad Request
  let id = null;
  if (rawId !== undefined) {
    id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return respond(400, { error: `Invalid id: "${rawId}"` });
    }
  }

  const store = JSON.parse(db);

  // 1. GET /items
  if (method === "GET" && resource === "items" && id === null) {
    return respond(200, store.items);
  }

  // 2. GET /items/:id
  if (method === "GET" && resource === "items" && id !== null) {
    const item = store.items.find((entry) => entry.id === id);
    if (!item) {
      return respond(404, { error: `Item ${id} not found` });
    }
    return respond(200, item);
  }

  // 3. GET /users
  if (method === "GET" && resource === "users" && id === null) {
    return respond(200, store.users);
  }

  // 4. PATCH /items/:id
  if (method === "PATCH" && resource === "items" && id !== null) {
    const { data: patch, error } = parseJsonBody(probody);
    if (error || patch === null || typeof patch !== "object" || Array.isArray(patch)) {
      return respond(400, { error: error ?? "Patch body must be a JSON object" });
    }

    const index = store.items.findIndex((entry) => entry.id === id);
    if (index === -1) {
      return respond(404, { error: `Item ${id} not found` });
    }

    const current = store.items[index];
    if (patch.state !== undefined && !canTransition(current.state, patch.state)) {
      return respond(409, {
        error: `Cannot transition item ${id} from "${current.state}" to "${patch.state}"`
      });
    }

    const updated = { ...current, ...patch, id: current.id };
    store.items[index] = updated;
    db = JSON.stringify(store);

    return respond(200, updated);
  }

  // 5. POST /items (swap this basic check for your validation.js helper once written)
  if (method === "POST" && resource === "items" && id === null) {
    const { data: payload, error } = parseJsonBody(body);
    if (error || payload === null || typeof payload !== "object" || Array.isArray(payload)) {
      return respond(400, { errors: [error ?? "Body must be a JSON object"] });
    }

    const errors = [];
    if (typeof payload.title !== "string" || payload.title.trim() === "") {
      errors.push("title is required");
    }
    if (errors.length > 0) {
      return respond(400, { errors });
    }

    const nextId =
      store.items.length === 0
        ? 1
        : Math.max(...store.items.map((entry) => entry.id)) + 1;

    const created = {
      id: nextId,
      title: payload.title.trim(),
      type: payload.type ?? "Task",
      state: payload.state ?? "New",
      priority: payload.priority ?? 2,
      points: payload.points ?? 0,
      assignee: payload.assignee ?? null,
      tags: Array.isArray(payload.tags) ? [...new Set(payload.tags)] : []
    };

    store.items.push(created);
    db = JSON.stringify(store);

    return respond(201, created);
  }

  return respond(404, { error: `Route not found: ${method} ${path}` });
};
