const SAFE_IMAGE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,180}$/;
const OBJECT_ID = /^[a-f0-9]{24}$/i;

function cleanText(value, max) {
  return String(value || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

function safeImageName(value) {
  const name = String(value || "");
  if (!SAFE_IMAGE.test(name) || name.includes("..")) return "";
  return name;
}

function isObjectId(value) {
  return OBJECT_ID.test(String(value || ""));
}

function publicGallery(doc) {
  const images = (doc.images || []).map(safeImageName).filter(Boolean);
  return {
    id: String(doc._id),
    title: cleanText(doc.title, 120),
    caption: cleanText(doc.caption, 400),
    images,
    cover: images[0] || "",
  };
}

function splitLines(value, maxItems = 40, maxLen = 400) {
  if (Array.isArray(value)) {
    return value.map((item) => cleanText(item, maxLen)).filter(Boolean).slice(0, maxItems);
  }
  return String(value || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => cleanText(line.replace(/^[•\-\*]\s*/, ""), maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function publicJob(doc, { includeDescription = false } = {}) {
  const closingOn = doc.closingOn ? new Date(doc.closingOn) : null;
  const createdAt = doc.createdAt ? new Date(doc.createdAt) : null;
  const summary = cleanText(doc.summary || doc.description, 280);
  const job = {
    id: String(doc._id),
    title: cleanText(doc.title, 120),
    department: cleanText(doc.department, 80),
    organization: cleanText(doc.organization || doc.department, 120) || "The Birchwood Academy",
    employmentType: doc.employmentType || "FULL_TIME",
    location: cleanText(doc.location, 80) || "Campus",
    summary,
    closingOn: closingOn && !Number.isNaN(closingOn.getTime()) ? closingOn.toISOString() : null,
    createdAt: createdAt && !Number.isNaN(createdAt.getTime()) ? createdAt.toISOString() : null,
  };
  if (includeDescription) {
    job.description = cleanText(doc.description || doc.summary, 4000);
    job.responsibilities = splitLines(doc.responsibilities);
    job.requirements = splitLines(doc.requirements);
    job.workingConditions = cleanText(doc.workingConditions, 2000);
    job.physicalDemands = cleanText(doc.physicalDemands, 2000);
    job.summaryNote = cleanText(doc.summaryNote, 600);
  }
  return job;
}

function publicBlog(doc, { includeBody = false } = {}) {
  const createdAt = doc.createdAt ? new Date(doc.createdAt) : null;
  const blog = {
    id: String(doc._id),
    slug: cleanText(doc.slug, 180),
    title: cleanText(doc.title, 160),
    excerpt: cleanText(doc.excerpt, 400),
    label: cleanText(doc.label, 40) || "Guide",
    image: safeImageName(doc.image),
    createdAt: createdAt && !Number.isNaN(createdAt.getTime()) ? createdAt.toISOString() : null,
  };
  if (includeBody) {
    blog.paragraphs = Array.isArray(doc.paragraphs)
      ? doc.paragraphs.map((item) => cleanText(item, 4000)).filter(Boolean).slice(0, 40)
      : [];
  }
  return blog;
}

function jobIsOpen(doc, now = new Date()) {
  if (!doc) return false;
  if (doc.status && doc.status !== "OPEN") return false;
  if (!doc.closingOn) return true;
  const closing = new Date(doc.closingOn);
  if (Number.isNaN(closing.getTime())) return true;
  return closing.getTime() >= now.getTime();
}

module.exports = {
  SAFE_IMAGE,
  cleanText,
  safeImageName,
  isObjectId,
  publicGallery,
  publicJob,
  publicBlog,
  jobIsOpen,
};
