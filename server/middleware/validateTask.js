const validPriorities = ["high", "medium", "low"];
const validStatuses = ["pending", "in-progress", "completed"];

const validateTask = (req, res, next) => {
  const body = req.body;
  const isCreate = req.method === "POST";
  const errors = [];

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ success: false, message: "Request body must be a JSON object" });
  }

  const { title, subject, priority, status, dueDate } = body;

  if (title === undefined) {
    if (isCreate) {
      errors.push("title is required");
    }
  } else if (typeof title !== "string" || title.trim() === "") {
    errors.push("title must be a non-empty string");
  } else if (title.trim().length > 50) {
    errors.push("title must be 50 characters or less");
  }

  if (subject === undefined) {
    if (isCreate) {
      errors.push("subject is required");
    }
  } else if (typeof subject !== "string" || subject.trim() === "") {
    errors.push("subject must be a non-empty string");
  }

  if (priority !== undefined && !validPriorities.includes(priority)) {
    errors.push("priority must be high, medium or low");
  }

  if (status !== undefined && !validStatuses.includes(status)) {
    errors.push("status must be pending, in-progress or completed");
  }

  if (dueDate !== undefined && (typeof dueDate !== "string" || isNaN(Date.parse(dueDate)))) {
    errors.push("dueDate must be a valid date like 2026-12-31");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }

  next();
};

module.exports = validateTask;
