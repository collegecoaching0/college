import Joi from 'joi';

// User registration validation schema
export const registerSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please enter a valid email address',
      'any.required': 'Email is required'
    }),
  password: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    }),
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      'string.pattern.base': 'Please enter a valid 10-digit phone number',
      'any.required': 'Phone number is required'
    }),
  collegeName: Joi.string()
    .min(2)
    .required()
    .messages({
      'string.min': 'College name must be at least 2 characters long',
      'any.required': 'College name is required'
    })
});

// User login validation schema
export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please enter a valid email address',
      'any.required': 'Email is required'
    }),
  password: Joi.string()
    .required()
    .messages({
      'any.required': 'Password is required'
    })
});

// Video link validation schema
export const videoLinkSchema = Joi.object({
  title: Joi.string()
    .required()
    .messages({
      'any.required': 'Video title is required'
    }),
  url: Joi.string()
    .uri()
    .required()
    .messages({
      'string.uri': 'Please enter a valid video URL',
      'any.required': 'Video URL is required'
    }),
  description: Joi.string()
    .optional(),
  duration: Joi.string()
    .optional(),
  order: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .messages({
      'number.base': 'Order must be a number',
      'number.integer': 'Order must be an integer',
      'number.min': 'Order must be 0 or greater'
    })
});

// Course creation validation schema
export const createCourseSchema = Joi.object({
  name: Joi.string()
    .required()
    .messages({
      'any.required': 'Course name is required'
    }),
  description: Joi.string()
    .optional(),
  courseType: Joi.string()
    .required()
    .messages({
      'any.required': 'Course type is required'
    }),
  semester: Joi.string()
    .required()
    .messages({
      'any.required': 'Semester is required'
    }),
  language: Joi.string()
    .valid('English', 'Gujarati')
    .required()
    .messages({
      'any.only': 'Language must be either English or Gujarati',
      'any.required': 'Language is required'
    }),
  videoLinks: Joi.array()
    .items(videoLinkSchema)
    .min(1)
    .required()
    .messages({
      'array.min': 'At least one video link is required',
      'any.required': 'Video links are required'
    })
});

// Course update validation schema
export const updateCourseSchema = Joi.object({
  name: Joi.string()
    .optional(),
  description: Joi.string()
    .optional(),
  courseType: Joi.string()
    .optional(),
  semester: Joi.string()
    .optional(),
  language: Joi.string()
    .valid('English', 'Gujarati')
    .optional()
    .messages({
      'any.only': 'Language must be either English or Gujarati'
    }),
  videoLinks: Joi.array()
    .items(videoLinkSchema)
    .optional(),
  isActive: Joi.boolean()
    .optional()
});

// Course type creation validation schema
export const createCourseTypeSchema = Joi.object({
  name: Joi.string()
    .valid('MCOM', 'BCOM')
    .required()
    .messages({
      'any.only': 'Course type must be either MCOM or BCOM',
      'any.required': 'Course type name is required'
    }),
  description: Joi.string()
    .required()
    .messages({
      'any.required': 'Description is required'
    })
});

// Semester creation validation schema (only requires number)
export const createSemesterSchema = Joi.object({
  number: Joi.number()
    .integer()
    .min(1)
    .max(6)
    .required()
    .messages({
      'number.base': 'Semester number must be a number',
      'number.integer': 'Semester number must be an integer',
      'number.min': 'Semester number must be between 1 and 6',
      'number.max': 'Semester number must be between 1 and 6',
      'any.required': 'Semester number is required'
    })
});

// Language creation validation schema
export const createLanguageSchema = Joi.object({
  name: Joi.string()
    .valid('English', 'Gujarati')
    .required()
    .messages({
      'any.only': 'Language must be either English or Gujarati',
      'any.required': 'Language name is required'
    }),
  code: Joi.string()
    .valid('eng', 'guj')
    .required()
    .messages({
      'any.only': 'Language code must be either eng or guj',
      'any.required': 'Language code is required'
    })
});

// Validation middleware function
export const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errorDetails
      });
    }

    // Replace req.body with validated data
    req.body = value;
    next();
  };
}; 