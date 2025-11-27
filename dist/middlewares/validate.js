"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDTO = validateDTO;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function validateDTO(dtoClass) {
    return async (req, res, next) => {
        const obj = (0, class_transformer_1.plainToInstance)(dtoClass, req.body);
        const errors = await (0, class_validator_1.validate)(obj, { whitelist: true, forbidNonWhitelisted: false });
        if (errors.length > 0) {
            return res.status(400).json({ message: 'validation failed', errors });
        }
        req.body = obj;
        next();
    };
}
