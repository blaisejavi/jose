const { body, param, validationResult } = require('express-validator');

// Middleware to return validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array().map(e => e.msg) });
  next();
};

const loginRules = [
  body('username').trim().notEmpty().withMessage('Username is required')
    .isLength({ max: 50 }).withMessage('Username too long'),
  body('password').notEmpty().withMessage('Password is required')
    .isLength({ max: 100 }).withMessage('Password too long'),
];

const employeeRules = [
  body('EmpFirstName').trim().notEmpty().withMessage('First name is required')
    .isLength({ max: 50 }).withMessage('First name max 50 chars')
    .matches(/^[a-zA-Z\s''-]+$/).withMessage('First name must contain only letters'),
  body('EmpLastName').trim().notEmpty().withMessage('Last name is required')
    .isLength({ max: 50 }).withMessage('Last name max 50 chars')
    .matches(/^[a-zA-Z\s''-]+$/).withMessage('Last name must contain only letters'),
  body('EmpEmail').trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email address')
    .normalizeEmail(),
  body('EmpGender').optional()
    .isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender value'),
  body('EmpDateOfBirth').optional({ checkFalsy: true })
    .isDate().withMessage('Invalid date of birth'),
  body('EmpHireDate').optional({ checkFalsy: true })
    .isDate().withMessage('Invalid hire date'),
  body('EmpTelephone').optional()
    .isMobilePhone().withMessage('Invalid telephone number'),
  body('EmpStatus').optional()
    .isIn(['on leave', 'left', 'blacklisted', 'deceased', 'on mission'])
    .withMessage('Invalid status value'),
  body('DeptID').optional({ checkFalsy: true })
    .isInt({ min: 1 }).withMessage('Invalid department'),
  body('PosID').optional({ checkFalsy: true })
    .isInt({ min: 1 }).withMessage('Invalid position'),
];

const departmentRules = [
  body('DeptName').trim().notEmpty().withMessage('Department name is required')
    .isLength({ max: 100 }).withMessage('Department name max 100 chars')
    .escape(),
];

const positionRules = [
  body('PosName').trim().notEmpty().withMessage('Position name is required')
    .isLength({ max: 100 }).withMessage('Position name max 100 chars')
    .escape(),
  body('RequiredQualification').optional()
    .isLength({ max: 255 }).withMessage('Qualification max 255 chars')
    .escape(),
];

const idParamRule = [
  param('id').isInt({ min: 1 }).withMessage('Invalid ID parameter'),
];

module.exports = {
  validate,
  loginRules,
  employeeRules,
  departmentRules,
  positionRules,
  idParamRule,
};
