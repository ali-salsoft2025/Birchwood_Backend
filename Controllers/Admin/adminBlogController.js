const fs = require("fs");
const Blog = require("../../Models/Blog");
const { ApiResponse } = require("../../Helpers");
const { cleanText, isObjectId, safeImageName } = require("../../Helpers/publicPayload");

function unlinkImage(filename) {
  const name = safeImageName(filename);
  if (!name) return;
  const filePath = `./Uploads/${name}`;
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

function readParagraphs(value) {
  if (Array.isArray(value)) {
    return value.map((item) => cleanText(item, 4000)).filter(Boolean).slice(0, 40);
  }
  const raw = String(value || "")
    .replace(/\r\n/g, "\n")
    .trim();
  if (!raw) return [];
  return raw
    .split(/\n\s*\n/)
    .map((item) => cleanText(item, 4000))
    .filter(Boolean)
    .slice(0, 40);
}

async function uniqueSlug(base, excludeId) {
  let slug = slugify(base) || "note";
  let attempt = slug;
  let n = 2;
  while (true) {
    const filter = { slug: attempt };
    if (excludeId) filter._id = { $ne: excludeId };
    const exists = await Blog.exists(filter);
    if (!exists) return attempt;
    attempt = `${slug}-${n}`.slice(0, 180);
    n += 1;
    if (n > 50) return `${slug}-${Date.now()}`;
  }
}

function readBlog(body, current = {}, { requireImage = false } = {}) {
  const title = cleanText(body.title, 160);
  const excerpt = cleanText(body.excerpt ?? current.excerpt, 400);
  const label = cleanText(body.label ?? current.label, 40) || "Guide";
  const paragraphs = body.paragraphs != null || body.body != null
    ? readParagraphs(body.paragraphs != null ? body.paragraphs : body.body)
    : current.paragraphs || [];
  const status =
    body.status === "DRAFT" || body.status === "PUBLISHED"
      ? body.status
      : current.status || "PUBLISHED";

  let image = current.image || "";
  if (body.image) {
    const nextImage = safeImageName(body.image);
    if (nextImage) image = nextImage;
  }
  if (requireImage && !image) return { error: "Cover image is required" };
  if (!title) return { error: "Title is required" };
  if (!paragraphs.length) return { error: "Add at least one paragraph" };

  return {
    title,
    excerpt,
    label,
    paragraphs,
    status,
    image,
    slugInput: cleanText(body.slug, 180),
  };
}

exports.listBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).limit(300).lean();
    return res.json(ApiResponse({ blogs }, "", true));
  } catch (error) {
    return res.status(500).json(ApiResponse({}, "Unable to load blogs", false));
  }
};

exports.getBlog = async (req, res) => {
  try {
    if (!isObjectId(req.params.id)) return res.status(404).json(ApiResponse({}, "Blog not found", false));
    const blog = await Blog.findById(req.params.id).lean();
    if (!blog) return res.status(404).json(ApiResponse({}, "Blog not found", false));
    return res.json(ApiResponse({ blog }, "", true));
  } catch (error) {
    return res.status(500).json(ApiResponse({}, "Unable to load this blog", false));
  }
};

exports.createBlog = async (req, res) => {
  try {
    const next = readBlog(req.body, {}, { requireImage: true });
    if (next.error) {
      if (req.body.image) unlinkImage(req.body.image);
      return res.status(400).json(ApiResponse({}, next.error, false));
    }
    const slug = await uniqueSlug(next.slugInput || next.title);
    const blog = await Blog.create({
      title: next.title,
      slug,
      excerpt: next.excerpt,
      label: next.label,
      image: next.image,
      paragraphs: next.paragraphs,
      status: next.status,
    });
    return res.status(201).json(ApiResponse({ blog }, "Blog added", true));
  } catch (error) {
    if (req.body.image) unlinkImage(req.body.image);
    return res.status(500).json(ApiResponse({}, "Unable to add this blog", false));
  }
};

exports.updateBlog = async (req, res) => {
  try {
    if (!isObjectId(req.params.id)) {
      if (req.body.image) unlinkImage(req.body.image);
      return res.status(404).json(ApiResponse({}, "Blog not found", false));
    }
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      if (req.body.image) unlinkImage(req.body.image);
      return res.status(404).json(ApiResponse({}, "Blog not found", false));
    }

    const previousImage = blog.image;
    const next = readBlog(req.body, blog, { requireImage: false });
    if (next.error) {
      if (req.body.image) unlinkImage(req.body.image);
      return res.status(400).json(ApiResponse({}, next.error, false));
    }

    const slugBase = next.slugInput || next.title;
    const slug = await uniqueSlug(slugBase, blog._id);

    blog.title = next.title;
    blog.slug = slug;
    blog.excerpt = next.excerpt;
    blog.label = next.label;
    blog.paragraphs = next.paragraphs;
    blog.status = next.status;
    blog.image = next.image;
    await blog.save();

    if (req.body.image && previousImage && previousImage !== blog.image) {
      unlinkImage(previousImage);
    }

    return res.json(ApiResponse({ blog }, "Blog updated", true));
  } catch (error) {
    if (req.body.image) unlinkImage(req.body.image);
    return res.status(500).json(ApiResponse({}, "Unable to update this blog", false));
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    if (!isObjectId(req.params.id)) return res.status(404).json(ApiResponse({}, "Blog not found", false));
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json(ApiResponse({}, "Blog not found", false));
    unlinkImage(blog.image);
    return res.json(ApiResponse({}, "Blog deleted", true));
  } catch (error) {
    return res.status(500).json(ApiResponse({}, "Unable to delete this blog", false));
  }
};
