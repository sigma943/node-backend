export const serverLogger = (req, res, next) => {
    console.log(`[${req.method}, ${req.path} - ${req.url}]`);
    next();
}