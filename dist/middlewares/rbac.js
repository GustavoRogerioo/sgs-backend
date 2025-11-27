"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allowRoles = allowRoles;
// allowedRoles can be a string or array of strings
function allowRoles(allowedRoles) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    return (req, res, next) => {
        const user = req.user;
        if (!user)
            return res.status(401).json({ message: 'unauthorized' });
        if (!roles.includes(user.role))
            return res.status(403).json({ message: 'forbidden' });
        next();
    };
}
