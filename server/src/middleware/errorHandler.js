
export const errorHandler = (err, req, res, next) => {
  // console.error(err);

  // Handle malformed JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body",
    });
  }

  // Handle request body exceeding the size limit
  if (err.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Request body is too large",
    });
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(err.errors)
        .map((error) => error.message)
        .join(", "),
    });
  }

  // Handle invalid MongoDB data types
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid data provided",
    });
  }

  // Handle unexpected server errors
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
