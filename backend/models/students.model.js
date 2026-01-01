const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Student = sequelize.define(
  "Student",
  {
    admission_no: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    roll_no: DataTypes.STRING,

    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    last_name: DataTypes.STRING,

    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
      allowNull: false,
    },

    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    /* Academic */
    class: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    section: DataTypes.STRING,
    academic_year: DataTypes.STRING,
    admission_date: DataTypes.DATEONLY,
    previous_school: DataTypes.STRING,

    /* Contact */
    student_mobile: DataTypes.STRING,
    student_email: DataTypes.STRING,
    address: DataTypes.TEXT,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    pincode: DataTypes.STRING,

    /* Parents */
    father_name: DataTypes.STRING,
    father_mobile: DataTypes.STRING,
    father_occupation: DataTypes.STRING,

    mother_name: DataTypes.STRING,
    mother_mobile: DataTypes.STRING,
    mother_occupation: DataTypes.STRING,

    /* Identification */
    aadhar_no: DataTypes.STRING,
    nationality: DataTypes.STRING,
    religion: DataTypes.STRING,

    category: {
      type: DataTypes.ENUM("General", "OBC", "SC", "ST", "Other"),
    },

    /* Documents */
    documents_submitted: DataTypes.TEXT,

    status: {
      type: DataTypes.ENUM(
        "Active",
        "Inactive",
        "Transferred",
        "Passed Out"
      ),
      defaultValue: "Active",
    },

    student_photo: DataTypes.STRING,
    remarks: DataTypes.TEXT,
  },
  {
    tableName: "students",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Student;
