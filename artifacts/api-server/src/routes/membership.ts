import { Router, type IRouter } from "express";
import { db, membershipsTable } from "@workspace/db";
import { SubmitMembershipBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/membership", async (req, res) => {
  const parsed = SubmitMembershipBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed" });
    return;
  }

  const [membership] = await db
    .insert(membershipsTable)
    .values({ ...parsed.data, status: "pending" })
    .returning();

  res.status(201).json(membership);
});

export default router;
