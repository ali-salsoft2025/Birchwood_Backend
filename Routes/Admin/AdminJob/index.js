const express = require("express");
const router = express.Router();
const { adminRoute } = require("../../../Middlewares/auth");
const {
  listJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  listApplications,
  updateApplication,
  deleteApplication,
} = require("../../../Controllers/Admin/adminJobController");

router.get("/applications", adminRoute, listApplications);
router.post("/applications/:id", adminRoute, updateApplication);
router.get("/applications/delete/:id", adminRoute, deleteApplication);

router.get("/delete/:id", adminRoute, deleteJob);
router.get("/", adminRoute, listJobs);
router.get("/:id", adminRoute, getJob);
router.post("/", adminRoute, createJob);
router.post("/:id", adminRoute, updateJob);

module.exports = router;
