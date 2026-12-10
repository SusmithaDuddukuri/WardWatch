// Add patient movement history records
// Standalone WardWatch feature foundation.

export const featureName = "patient-movement";
export const requiredFields = ["patientId","sourceLocation","destinationLocation","movedAt"];

export function validateRecord(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      errors: ["Input must be an object."]
    };
  }

  for (const field of requiredFields) {
    const value = input[field];

    if (
      value === undefined ||
      value === null ||
      String(value).trim() === ""
    ) {
      errors.push(field + " is required.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function createRecord(input, options = {}) {
  const validation = validateRecord(input);

  if (!validation.valid) {
    return {
      success: false,
      errors: validation.errors
    };
  }

  const timestamp = options.createdAt || new Date().toISOString();

  return {
    success: true,
    record: {
      ...input,
      id: options.id || null,
      createdAt: timestamp,
      updatedAt: timestamp
    }
  };
}

export function normalizeRecord(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("A record object is required.");
  }

  const normalized = {};

  for (const [key, value] of Object.entries(input)) {
    normalized[key] = typeof value === "string" ? value.trim() : value;
  }

  return normalized;
}
