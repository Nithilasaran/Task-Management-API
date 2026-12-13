
const errorMiddleware = (err, req, res, next) => {

    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    // Handle MongoDB validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;
    }

    // Handle invalid MongoDB IDs
    if (err.name === "CastError") {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorMiddleware;
