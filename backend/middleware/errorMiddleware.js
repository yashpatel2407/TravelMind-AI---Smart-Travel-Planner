// 404 Not Found Middleware: Catch all unmapped routes
export const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

// Central Global Error Handler Middleware
export const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    
    // Format according to requested response format
    res.json({
        success: false,
        message: err.message,
        data: process.env.NODE_ENV === "development" ? { stack: err.stack } : {}
    });
};
