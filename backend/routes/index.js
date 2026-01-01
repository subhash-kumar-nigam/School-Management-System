const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const authGuard = require("../middleware/authGuard");
const schema = require("../validations/auth.validation");
const validate = require("../utils/validator");

// Routers
const contactus = require("./contactus.router");
const apply = require("./apply.router");
const careerRoutes = require("./career.routes")
const blog = require("./blog.routes")
const admin = require("./admin.router")
const gallery = require("./gallery.router")
const service = require("./service.router")
const faq = require("./faq.routes")
const team = require("./team.router")
const bus = require("./bus.routes")
const accountRoutes = require("./account.routes")
const infrastructure = require("./infrastructure.routes")
const uniform = require("./uniform.routes")
const holidays = require("./holiday.routes")
const examupdate = require("./exam.routes")
const schoolnotification = require("./schoolNotification.routes")
const awards = require("./award.routes")
const news = require("./news.routes")
const feestucture = require("./feeStructure.routes")
const topstudent = require("./topstudent.routes")
const management = require("./management.routes")
const syllabus = require("./syllabus.routes")
const events = require("./event.routes")
const blogs = require("./blog.routes")
const boardmassage = require("./boardMessage.routes")
const admission = require("./admission.routes")
const rightapproach = require("./rightApproach.routes")
const academicsection = require("./academicSection.routes")
const academiccalendar = require("./academicCalendar.routes")
const timetable = require("./timetable.routes")
const totalstudent = require("./totalStudent.routes")
const student = require("./students.routes")
const feesmanagement = require("./feeManagement.routes")
const staff = require("./schoolStaff.routes")
const salary = require("./staffSalaryMonthly.routes")



// ===============================
// Route Registration
// ===============================
router.use("/contactus", contactus);
router.use("/apply", apply);
router.use("/career", careerRoutes);
router.use("/blog", blog);
router.use("/admin", admin);
router.use("/gallery", gallery);
router.use("/service", service);
router.use("/faq", faq);
router.use("/team", team);
router.use("/account", accountRoutes);
router.use("/infrastructure", infrastructure);
router.use("/bus", bus);
router.use("/uniforms", uniform);
router.use("/holidays", holidays);
router.use("/examupdate", examupdate);
router.use("/schoolnotification", schoolnotification);
router.use("/awards", awards);
router.use("/news", news);
router.use("/feestucture", feestucture);
router.use("/topstudent", topstudent);
router.use("/management", management);
router.use("/syllabus", syllabus);
router.use("/events", events);
router.use("/blogs", blogs);
router.use("/boardmassage", boardmassage);
router.use("/admission", admission);
router.use("/rightapproach", rightapproach);
router.use("/academicsection", academicsection);
router.use("/academic-calendar", academiccalendar);
router.use("/timetable", timetable);
router.use("/totalstudent", totalstudent);
router.use("/students", student);
router.use("/feesmanagement", feesmanagement);
router.use("/staff", staff);
router.use("/staff-salary", salary);



// ===============================
// Auth Routes
// ===============================
router.post("/register", validate(schema.register), authController.register);
router.post("/login", validate(schema.login), authController.login);
router.post("/logout", authController.logout);
router.get("/users", authGuard, authController.getUser);

// ===============================
// Example Home Route (Optional)
// ===============================
router.get("/home", async (req, res) => {
  try {
    // Dummy response (you can replace this with real DB calls)
    res.status(200).json({
      message: "Home API working fine 🚀",
      data: {
        gallery: [],
        banner: [],
        product: [],
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Error loading home data.",
    });
  }
});

// ===============================
// Example Dashboard (Optional)
// ===============================
router.get("/dashboard", authGuard, async (req, res) => {
  try {
    // Dummy response — replace with actual model counts if needed
    res.status(200).json({
      message: "Dashboard data fetched successfully",
      table_counts: {
        student_resume: 0,
        product: 0,
        gallery: 0,
        media: 0,
        banner: 0,
        contactus: 0,
        ourteam: 0,
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    res.status(500).json({
      message: error.message || "Some error occurred while retrieving dashboard data.",
    });
  }
});

// ===============================
// Fallback Route (for 404)
// ===============================
router.all("*", (req, res) =>
  res.status(404).json({ message: "Route not found ❌" })
);

module.exports = router;
