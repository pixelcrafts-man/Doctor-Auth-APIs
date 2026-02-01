import Joi from "joi";

export const doctorRegisterSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),

  specialty: Joi.string().required(),
  medical_reg_no: Joi.string().required(),

  experience: Joi.number().min(0).required(),
  clinic_name: Joi.string().required(),

  password: Joi.string().min(6).required(),
  confirm_password: Joi.string().valid(Joi.ref("password")).required()
    .messages({ "any.only": "Passwords do not match" })
});
