
import mongoose from "mongoose";
import Task from "../models/Task.js";

const allowedStatuses = ["To Do", "In Progress", "Done"];
const allowedPriorities = ["Low", "Medium", "High"];

// Check whether request body is a valid object
const isValidBody = (body) => {
  return (
    body !== null &&
    typeof body === "object" &&
    !Array.isArray(body)
  );
};

// Get fields that are not supported by the API
const getUnexpectedFields = (body, allowedFields) => {
  return Object.keys(body).filter(
    (field) => !allowedFields.includes(field)
  );
};

// Normalize a value and match it against allowed values
const normalizeEnumValue = (value, allowedValues) => {
  if (typeof value !== "string") {
    return null;
  }

  const normalizedValue = value.trim();

  return (
    allowedValues.find(
      (allowedValue) =>
        allowedValue.toLowerCase() ===
        normalizedValue.toLowerCase()
    ) || null
  );
};

// Create a new task
export const createTask = async (req, res, next) => {
  try {
    const body = req.body;

    if (!isValidBody(body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a valid object",
      });
    }

    const { title, description, status, priority } = body;

    // Check for unsupported fields
    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
    ];

    const unexpectedFields = getUnexpectedFields(
      body,
      allowedFields
    );

    if (unexpectedFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Unsupported field(s): ${unexpectedFields.join(", ")}. Allowed fields are: ${allowedFields.join(", ")}.`,
      });
    }

    // Validate title
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required and must be a string",
      });
    }

    const normalizedTitle = title.trim();

    if (normalizedTitle.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Title cannot exceed 100 characters",
      });
    }

    // Validate optional description
    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    // Normalize optional status
    let normalizedStatus;

    if (status !== undefined) {
      normalizedStatus = normalizeEnumValue(
        status,
        allowedStatuses
      );

      if (!normalizedStatus) {
        return res.status(400).json({
          success: false,
          message: `Invalid task status. Allowed values are: ${allowedStatuses.join(", ")}.`,
        });
      }
    }

    // Normalize optional priority
    let normalizedPriority;

    if (priority !== undefined) {
      normalizedPriority = normalizeEnumValue(
        priority,
        allowedPriorities
      );

      if (!normalizedPriority) {
        return res.status(400).json({
          success: false,
          message: `Invalid task priority. Allowed values are: ${allowedPriorities.join(", ")}.`,
        });
      }
    }

    const task = await Task.create({
      title: normalizedTitle,
      description:
        description === undefined ? undefined : description.trim(),
      status: normalizedStatus,
      priority: normalizedPriority,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Get all tasks, with optional status filter
export const getTasks = async (req, res, next) => {
  try {
    const { status } = req.query;

    let matchedStatus;

    if (status !== undefined) {
      matchedStatus = normalizeEnumValue(
        status,
        allowedStatuses
      );

      if (!matchedStatus) {
        return res.status(400).json({
          success: false,
          message: `Invalid task status. Allowed values are: ${allowedStatuses.join(", ")}.`,
        });
      }
    }

    const filter = matchedStatus
      ? { status: matchedStatus }
      : {};

    const tasks = await Task.find(filter).sort({
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Update task details
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const body = req.body

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      })
    }

    // Validate request body
    if (!isValidBody(body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a valid object",
      })
    }

    // Only these fields can be updated
    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
    ]

    const unexpectedFields = getUnexpectedFields(
      body,
      allowedFields
    )

    if (unexpectedFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Unsupported field(s): ${unexpectedFields.join(", ")}. Allowed fields are: ${allowedFields.join(", ")}.`,
      })
    }

    // Reject an empty update
    if (Object.keys(body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update a task",
      })
    }

    const updateData = {}

    // Validate title if provided
    if (body.title !== undefined) {
      if (typeof body.title !== "string" || !body.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title is required and must be a string",
        })
      }

      const normalizedTitle = body.title.trim()

      if (normalizedTitle.length > 100) {
        return res.status(400).json({
          success: false,
          message: "Title cannot exceed 100 characters",
        })
      }

      updateData.title = normalizedTitle
    }

    // Validate description if provided
    if (body.description !== undefined) {
      if (typeof body.description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string",
        })
      }

      updateData.description = body.description.trim()
    }

    // Validate and normalize status if provided
    if (body.status !== undefined) {
      const normalizedStatus = normalizeEnumValue(
        body.status,
        allowedStatuses
      )

      if (!normalizedStatus) {
        return res.status(400).json({
          success: false,
          message: `Invalid task status. Allowed values are: ${allowedStatuses.join(", ")}.`,
        })
      }

      updateData.status = normalizedStatus
    }

    // Validate and normalize priority if provided
    if (body.priority !== undefined) {
      const normalizedPriority = normalizeEnumValue(
        body.priority,
        allowedPriorities
      )

      if (!normalizedPriority) {
        return res.status(400).json({
          success: false,
          message: `Invalid task priority. Allowed values are: ${allowedPriorities.join(", ")}.`,
        })
      }

      updateData.priority = normalizedPriority
    }

    const task = await Task.findByIdAndUpdate(
      id,
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      })
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

// Delete a task
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
