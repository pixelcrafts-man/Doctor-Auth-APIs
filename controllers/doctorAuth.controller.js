import { doctorRegisterSchema } from "../validators/doctorAuth.validator.js";
import { doctorService } from "../services/doctorAuth.service.js";

export const doctorController = {
  register: async (req, res, next) => {
    try {
      const { error } = doctorRegisterSchema.validate(req.body);
      if (error)
        return res.status(400).json({ status: false, message: error.message });

      const result = await doctorService.register(req.body);

      res.status(201).json({
        status: true,
        message: "Doctor Registered Successfully",
        data: result
      });
    } catch (err) {
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, code } = req.body;
      const doctor = await doctorService.login(email, code);

      if (!doctor)
        return res.status(400).json({ status: false, message: "Invalid email or code" });

      res.json({
        status: true,
        message: "Login Successful",
        data: doctor
      });
    } catch (err) {
      next(err);
    }
  },

  getSpecialties: async (req, res, next) => {
    try {
      const rows = await doctorService.getSpecialties();
      res.json({ status: true, data: rows });
    } catch (err) {
      next(err);
    }
  }
};

export const getAllDoctors = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id, full_name, email, phone, speciality, 
        medical_registration_number, experience, main_clinic_name
      FROM doctors
      ORDER BY id DESC`
    );

    return res.json({
      status: true,
      data: result.rows
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
      error: err.message
    });
  }
};

