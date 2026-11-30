/**
 * Seed website blog notes from the public careers/blog content.
 *
 *   node scripts/seed-blogs.js
 *
 * Uses local website images when present; otherwise downloads fallback photos.
 */
require("../config/loadEnv");
const fs = require("fs");
const path = require("path");
const Blog = require("../Models/Blog");
const { runStandalone } = require("../Helpers/seedConnection");

const UPLOAD_DIR = path.join(__dirname, "..", "Uploads");
const WEBSITE_BLOG_DIR = path.join(
  __dirname,
  "..",
  "..",
  "Birchwood_Website",
  "public",
  "images",
  "blog"
);

const BLOGS = [
  {
    slug: "helping-your-child-with-socialization",
    title: "Helping your child with socialization",
    excerpt:
      "Friendship grows in small, repeated moments: a greeting, a shared material, and an adult who stays nearby without taking over.",
    localImage: "blog-socialization.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Friendship",
    paragraphs: [
      "At Birchwood Montessori Academy, social life is part of the work of the day. Children greet one another, wait for a turn with a material, and ask for help in plain words. Those small exchanges are how confidence with other people begins.",
      "You can practise the same rhythm at home. Name the feeling you notice, then offer one clear next step: “You wanted that first. You can say, May I have a turn?” A short script is easier to remember than a long lecture.",
      "Mixed company helps. A younger child and an older child learn different things from the same game. One practises waiting. The other practises showing. Stay close enough to step in if someone is hurt, and far enough that they can finish the repair themselves.",
      "If a child hangs back, that is information, not a fault. Offer a job with a clear start and end, such as handing out cups or choosing a song. A useful role is often an easier way in than “go and play”.",
    ],
  },
  {
    slug: "a-prepared-space-at-home",
    title: "A prepared space at home",
    excerpt: "A low shelf, a few real tools, and a place for work to stay out teach more than a room full of toys.",
    localImage: "blog-prepared-space.jpg",
    imageUrl:
      "https://images.pexels.com/photos/4145354/pexels-photo-4145354.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "At home",
    paragraphs: [
      "The classrooms at Birchwood are arranged so a child can see what to do next. Materials sit on open shelves, each with its own place to return to. The same idea works on a much smaller scale at home.",
      "Choose one shelf the child can reach. Put out only what they can use this week: a cloth and a small jug, a puzzle, paper and a thick pencil. When the shelf is crowded, nothing looks choosable.",
      "Show the whole sequence once, slowly, then let them repeat it. Wiping a spill, buttoning a coat, or setting a place at the table is practical life. It is also concentration.",
      "Put the work away together at the end. The closing of an activity is part of the activity. A child who knows where something lives is freer to begin it again tomorrow.",
    ],
  },
  {
    slug: "why-practical-life-comes-first",
    title: "Why practical life comes first",
    excerpt:
      "Pouring, washing, and caring for the room come before abstract lessons because they build the hand, the will, and the habit of finishing.",
    localImage: "blog-practical-life.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613086/pexels-photo-8613086.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Practical life",
    paragraphs: [
      "Montessori practical life is ordinary work made small enough for a child: pouring water, washing a table, folding a cloth, caring for a plant. Birchwood uses this work because it is real, and because a child can tell when it is done well.",
      "The hand learns control. A jug that is not too heavy, a cloth that is not too large, and a tray that holds everything for the job let the child succeed without an adult rescuing the middle of the task.",
      "The will learns sequence. There is a beginning, a middle, and an end. Children who practise finishing a small job bring that same order to language and number later.",
      "You do not need a classroom set to begin. One real job a day, done with the child rather than for them, is enough. The point is the child’s own effort, not a perfect result.",
    ],
  },
  {
    slug: "following-your-childs-interest",
    title: "Following your child’s interest",
    excerpt:
      "Notice what your child returns to, then protect a quiet stretch of time so that interest can grow into real work.",
    localImage: "blog-observation.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613318/pexels-photo-8613318.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Observation",
    paragraphs: [
      "In a Montessori classroom, adults watch before they teach. The same habit helps at home. Notice which activity your child returns to without being asked, and which one they leave unfinished.",
      "When interest appears, clear a little space and time. Put the material where it can stay out. Ask fewer questions, and offer one short demonstration only if they are stuck.",
      "Interest is not the same as entertainment. A child who lines up cars, pours water again and again, or sorts buttons is concentrating. That concentration is the work.",
      "If the interest fades, pack the material away calmly. Another interest will come. Your job is to notice, not to force yesterday’s favourite into today’s afternoon.",
    ],
  },
  {
    slug: "language-through-everyday-talk",
    title: "Language through everyday talk",
    excerpt:
      "Rich language grows from real conversations: naming what you see, listening fully, and leaving room for the child to answer.",
    localImage: "blog-language.jpg",
    imageUrl:
      "https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Language",
    paragraphs: [
      "Children learn words from the adults who live beside them. At Birchwood, guides name materials clearly and speak in full sentences. Families can do the same at the table, on a walk, and while packing a bag.",
      "Describe what is happening instead of quizzing. “The jug is heavy. The water is cold.” Concrete talk builds vocabulary that sticks because it is tied to experience.",
      "Leave a pause after you speak. Children need time to find the word. Filling every silence with another prompt can interrupt the very sentence they were about to try.",
      "Read together, then talk about the picture. One shared book, revisited often, teaches more than a stack of new titles that never settle.",
    ],
  },
  {
    slug: "building-independence-in-small-steps",
    title: "Building independence in small steps",
    excerpt: "Independence grows when a child can finish a job alone: dressing, pouring, packing, and putting things back.",
    localImage: "blog-independence.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613094/pexels-photo-8613094.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Independence",
    paragraphs: [
      "Independence is not leaving a child alone with a hard task. It is arranging the environment so the next step is possible: a low hook, a small jug, shoes that fasten without help.",
      "Choose one routine and stay with it for a week. Putting on shoes, pouring water at snack, or packing the school bag are enough. Consistency matters more than variety.",
      "Expect mess while the skill is new. A towel under the jug, or a mat by the door, protects the floor and keeps the lesson going.",
      "Praise the effort you saw: “You poured carefully.” Specific notice teaches more than a general “good job,” and it keeps the focus on the child’s own work.",
    ],
  },
  {
    slug: "outdoor-time-and-steady-bodies",
    title: "Outdoor time and steady bodies",
    excerpt:
      "Fresh air, climbing, and open space help children settle their bodies so classroom work feels possible again.",
    localImage: "blog-movement.jpg",
    imageUrl:
      "https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Movement",
    paragraphs: [
      "Young children need to move. Outdoor time is not a break from learning; it is part of how the body prepares for careful work indoors.",
      "A short walk, a climb, or time with a ball can reset a restless afternoon. Match the activity to the energy you see, then return to a quieter task.",
      "At Birchwood, outdoor play sits beside the prepared classroom. Families can keep a similar rhythm: movement first when the body is restless, then a calm shelf or book.",
      "Dress for the weather so outdoor time is not cancelled lightly. A child who can play outside often brings a steadier focus back into the house.",
    ],
  },
  {
    slug: "grace-and-courtesy-at-home",
    title: "Grace and courtesy at home",
    excerpt: "Please, thank you, waiting, and gentle hands are practised in tiny lessons, not long lectures.",
    localImage: "blog-courtesy.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613317/pexels-photo-8613317.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Courtesy",
    paragraphs: [
      "Grace and courtesy in Montessori means short, clear lessons in how people live together: how to greet, how to interrupt politely, how to walk around someone’s work.",
      "At home, pick one courtesy and practise it for a few days. Knocking before entering, saying “excuse me,” or offering a seat are concrete enough for a young child to repeat.",
      "Model the behaviour yourself. Children copy the tone and the timing of the adults around them more readily than they remember a rule spoken once.",
      "When a courtesy is forgotten, offer a calm reminder and another chance. Shame stops practice. A second try keeps the lesson useful.",
    ],
  },
  {
    slug: "settling-into-a-new-classroom",
    title: "Settling into a new classroom",
    excerpt:
      "The first weeks are about trust and routine. Small, predictable habits help a child feel safe enough to begin work.",
    localImage: "blog-settling-in.jpg",
    imageUrl:
      "https://images.pexels.com/photos/8613087/pexels-photo-8613087.jpeg?auto=compress&cs=tinysrgb&w=1200",
    label: "Settling in",
    paragraphs: [
      "A new classroom asks a child to learn new people, new materials, and a new rhythm. That takes time. Trust grows through repeated, calm arrivals more than through one perfect first day.",
      "Keep mornings simple. The same goodbye, the same bag, and a short reassurance help more than a long speech at the door.",
      "Ask the guide what the child enjoyed. A familiar material or a friendly peer can become an anchor for the next morning.",
      "Expect tired afternoons at first. Settling is hard work. Extra rest, an early meal, and fewer after-school plans often help the child more than another activity.",
    ],
  },
];

async function downloadImage(url, destPath) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "BirchwoodSeedScript/1.0 (website blog seeder)",
    },
  });
  if (!res.ok) {
    throw new Error(`Could not download ${url} (${res.status})`);
  }
  await fs.promises.writeFile(destPath, Buffer.from(await res.arrayBuffer()));
}

async function ensureBlogImage(item) {
  await fs.promises.mkdir(UPLOAD_DIR, { recursive: true });
  const destName = `seed-${item.localImage}`;
  const destPath = path.join(UPLOAD_DIR, destName);

  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
    console.log(`Image kept: ${destName}`);
    return destName;
  }

  const localPath = path.join(WEBSITE_BLOG_DIR, item.localImage);
  if (fs.existsSync(localPath) && fs.statSync(localPath).size > 0) {
    await fs.promises.copyFile(localPath, destPath);
    console.log(`Image copied: ${item.localImage} → ${destName}`);
    return destName;
  }

  if (!item.imageUrl) {
    throw new Error(`Blog image not found locally and no download URL for ${item.localImage}`);
  }

  await downloadImage(item.imageUrl, destPath);
  console.log(`Image downloaded: ${destName}`);
  return destName;
}

async function seedBlogs() {
  if (!process.env.DB) {
    throw new Error("DB is not set in .env");
  }

  const slugs = BLOGS.map((item) => item.slug);
  const removed = await Blog.deleteMany({
    $or: [{ slug: { $in: slugs } }, { image: { $regex: /^seed-blog-/ } }],
  });
  if (removed.deletedCount) {
    console.log(`Removed ${removed.deletedCount} previously seeded blogs.`);
  }

  for (const item of BLOGS) {
    const image = await ensureBlogImage(item);
    await Blog.create({
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt,
      label: item.label,
      image,
      paragraphs: item.paragraphs,
      status: "PUBLISHED",
    });
    console.log(`Created blog: ${item.title}`);
  }

  console.log(`Seeded ${BLOGS.length} website blogs.`);
}

module.exports = { seedBlogs };

if (require.main === module) {
  runStandalone(seedBlogs)
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Failed to seed blogs:", err.message);
      process.exit(1);
    });
}
