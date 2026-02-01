import { pool } from "../config/database.js";
import { hashPassword } from "../utils/passwordHash.js";
import { generateLoginCode } from "../utils/generateCode.js";

export const doctorService = {

  getSpecialties: async () => {
    const result = await pool.query(`
      SELECT DISTINCT speciality AS name
      FROM doctors
      WHERE speciality IS NOT NULL
      ORDER BY name ASC
    `);
    return result.rows;
  },

  register: async (body) => {
    const {
      first_name,
      last_name,
      email,
      phone,
      specialty,
      medical_reg_no,
      experience,
      clinic_name,
      password
    } = body;

    const full_name = `${first_name} ${last_name}`;
    const password_hash = await hashPassword(password);
    const code = generateLoginCode();

    const insert = await pool.query(
      `
      INSERT INTO doctors 
      (full_name, email, phone, speciality, experience, password_hash, code, 
       medical_registration_number, main_clinic_name)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING id, full_name, email, speciality, code
      `,
      [
        full_name,
        email,
        phone,
        specialty,
        experience,
        password_hash,
        code,
        medical_reg_no,
        clinic_name
      ]
    );

    return insert.rows[0];
  },

  login: async (email, code) => {
    const res = await pool.query(
      `
      SELECT id, full_name, email, speciality 
      FROM doctors 
      WHERE email = $1 AND code = $2
      `,
      [email, code]
    );

    return res.rows[0];
  }
};
