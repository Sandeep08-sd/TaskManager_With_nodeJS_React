//
//
//
// import { TYPES, STATES } from "../toolkit/data.js";
// export const validateWorkItem = (input) => {
//   const { title, type, state, priority, points, assignee, tags } = input ?? {};
//   const errors = {};

//   if (
//     (typeof title !== "string" && title?.trim().length > 100) ||
//     title.trim()?.length < 3
//   ) {
//     errors.title = "Title should be with in the range of 3 to 100 charectors";
//   }
//   if (!TYPES.some((s) => s === type)) {
//     errors.type = "Types are not found";
//   }
// };

// ==========================================
import { TYPES, STATES } from "../toolkit/data.js";

const checkTitle = (title) => {
  if (typeof title !== "string") {
    return "Title must be a string between 3 and 100 characters";
  }
  const length = title.trim().length;
  if (length < 3 || length > 100) {
    return "Title must be between 3 and 100 characters after trimming";
  }
  return undefined;
};

const checkTags = (tags) => {
  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === "string")) {
    return "Tags must be an array of strings";
  }
  return undefined;
};

export const validateWorkItem = (input) => {
  // Guard against null, undefined, and non-object inputs without throwing.
  // Explicit null on optional fields (e.g. { priority: null }) stays null and fails validation
  // rather than silently falling back to a default, so invalid client payloads are caught.
  const safeInput =
    input !== null && typeof input === "object" && !Array.isArray(input)
      ? input
      : {};

  const {
    title,
    type,
    state = "New",
    priority = 3,
    points = 0,
    assignee,
    tags = []
  } = safeInput;

  const errors = {};

  const titleError = checkTitle(title);
  if (titleError) errors.title = titleError;

  if (!TYPES.includes(type)) {
    errors.type = `Type must be one of: ${TYPES.join(", ")}`;
  }

  if (!STATES.includes(state)) {
    errors.state = `State must be one of: ${STATES.join(", ")}`;
  }

  // Strict integer check: reject strings like "2" so callers send proper JSON numbers.
  if (!Number.isInteger(priority) || priority < 1 || priority > 4) {
    errors.priority = "Priority must be a whole number from 1 to 4";
  }

  if (typeof points !== "number" || Number.isNaN(points) || points < 0) {
    errors.points = "Points must be a number greater than or equal to 0";
  }

  if (assignee !== undefined && assignee !== null) {
    if (typeof assignee !== "string" || !assignee.includes("@")) {
      errors.assignee = "Assignee must be an email string containing '@' or null";
    }
  }

  const tagsError = checkTags(tags);
  if (tagsError) errors.tags = tagsError;

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  // Normalize before deduplicating (map -> Set) so ["UI", "ui ", "Ui"] becomes ["ui"].
  const cleanedTags = [...new Set(tags.map((tag) => tag.trim().toLowerCase()))];

  // Construct a fresh object with only the 7 allowed fields to prevent mass assignment.
  rxxeturn {
    ok: true,
    value: {
      title: title.trim(),
      type,
      state,
      priority,
      points,
      assignee: assignee ?? null,
      tags: cleanedTags
    }
  };
};

