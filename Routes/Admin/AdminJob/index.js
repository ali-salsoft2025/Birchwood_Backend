const express = require("express");
const router = express.Router();
const { adminRoute } = require("../../../Middlewares/auth");
const {
  listJobs,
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

router.get("/", adminRoute, listJobs);
router.post("/", adminRoute, createJob);
router.post("/:id", adminRoute, updateJob);
router.get("/delete/:id", adminRoute, deleteJob);

module.exports = router;
