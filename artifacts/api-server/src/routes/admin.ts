import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { db, contactsTable, membershipsTable } from "@workspace/db";
import { AdminLoginBody } from "@workspace/api-zod";
import { desc, eq, count } from "drizzle-orm";

const router: IRouter = Router();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ironpulse2024";

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (req.cookies?.admin_session === "authenticated") {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
}

router.post("/admin/login", (req, res) => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { username, password } = parsed.data;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    res.cookie("admin_session", "authenticated", {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    });
    res.json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

router.post("/admin/logout", (req, res) => {
  res.clearCookie("admin_session");
  res.json({ success: true, message: "Logged out" });
});

router.get("/admin/me", requireAuth, (req, res) => {
  res.json({ username: ADMIN_USERNAME, loggedIn: true });
});

router.get("/admin/contacts", requireAuth, async (_req, res) => {
  const contacts = await db.select().from(contactsTable).orderBy(desc(contactsTable.createdAt));
  res.json(contacts);
});

router.get("/admin/memberships", requireAuth, async (_req, res) => {
  const memberships = await db.select().from(membershipsTable).orderBy(desc(membershipsTable.createdAt));
  res.json(memberships);
});

router.get("/admin/stats", requireAuth, async (_req, res) => {
  const [totalContactsRow] = await db.select({ count: count() }).from(contactsTable);
  const [totalMembersRow] = await db.select({ count: count() }).from(membershipsTable);

  const [basicRow] = await db
    .select({ count: count() })
    .from(membershipsTable)
    .where(eq(membershipsTable.plan, "basic"));

  const [standardRow] = await db
    .select({ count: count() })
    .from(membershipsTable)
    .where(eq(membershipsTable.plan, "standard"));

  const [premiumRow] = await db
    .select({ count: count() })
    .from(membershipsTable)
    .where(eq(membershipsTable.plan, "premium"));

  res.json({
    totalContacts: Number(totalContactsRow?.count ?? 0),
    totalMembers: Number(totalMembersRow?.count ?? 0),
    basicMembers: Number(basicRow?.count ?? 0),
    standardMembers: Number(standardRow?.count ?? 0),
    premiumMembers: Number(premiumRow?.count ?? 0),
  });
});

router.delete("/admin/contacts/:id", requireAuth, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  await db.delete(contactsTable).where(eq(contactsTable.id, id));
  res.json({ success: true, message: "Deleted" });
});

router.delete("/admin/memberships/:id", requireAuth, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  await db.delete(membershipsTable).where(eq(membershipsTable.id, id));
  res.json({ success: true, message: "Deleted" });
});

export default router;
