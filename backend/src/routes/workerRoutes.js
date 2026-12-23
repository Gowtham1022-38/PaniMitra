
import express from "express";
import pool from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get authenticated user ID from JWT
const getUserId = (req) => {
  return req.user?.id || req.user?.userId || req.user?.user_id;
};

// GET /api/workers/nearby
router.get("/nearby", async (req, res) => {
  try {
    const latitude = Number(req.query.latitude);
    const longitude = Number(req.query.longitude);
    const service = req.query.service?.trim() || null;
    const radius = req.query.radius === undefined
      ? 25
      : Number(req.query.radius);

    if (
      req.query.latitude === undefined ||
      req.query.longitude === undefined ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude are required.",
      });
    }

    if (!Number.isFinite(radius) || radius <= 0 || radius > 200) {
      return res.status(400).json({
        success: false,
        message: "Radius must be between 1 and 200 KM.",
      });
    }

    const query = `
      WITH nearby_workers AS (
        SELECT
          wp.id AS worker_profile_id,
          u.id AS user_id,
          u.full_name,
          u.mobile,
          wp.experience_years,
          wp.description,
          wp.address,
          wp.city,
          wp.profile_image,
          sc.name AS service_name,
          ws.price,
          ROUND((
            6371 * 2 * ASIN(SQRT(LEAST(1,
              POWER(SIN(RADIANS(wp.latitude - $1) / 2), 2) +
              COS(RADIANS($1)) *
              COS(RADIANS(wp.latitude)) *
              POWER(SIN(RADIANS(wp.longitude - $2) / 2), 2)
            )))
          )::numeric, 2) AS distance_km
        FROM worker_profiles wp
        INNER JOIN users u ON u.id = wp.user_id
        INNER JOIN worker_services ws ON ws.worker_profile_id = wp.id
        INNER JOIN service_categories sc ON sc.id = ws.category_id
        WHERE
          u.role = 'WORKER'
          AND wp.is_available = TRUE
          AND wp.latitude IS NOT NULL
          AND wp.longitude IS NOT NULL
          AND ($3::text IS NULL OR sc.name ILIKE '%' || $3 || '%')
      )
      SELECT *
      FROM nearby_workers
      WHERE distance_km <= $4
      ORDER BY distance_km ASC;
    `;

    const result = await pool.query(query, [
      latitude,
      longitude,
      service,
      radius,
    ]);

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      search: {
        latitude,
        longitude,
        service,
        radius_km: radius,
      },
      workers: result.rows,
    });

  } catch (error) {
    console.error("Nearby workers error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch nearby workers.",
    });
  }
});

// GET /api/workers/profile
// Get logged-in worker profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }

    const result = await pool.query(
      `
      SELECT
        u.id AS user_id,
        u.full_name,
        u.email,
        u.mobile,
        u.role,
        wp.id AS worker_profile_id,
        wp.experience_years,
        wp.description,
        wp.address,
        wp.city,
        wp.profile_image,
        wp.is_available,
        wp.latitude,
        wp.longitude
      FROM users u
      INNER JOIN worker_profiles wp ON wp.user_id = u.id
      WHERE u.id = $1 AND u.role = 'WORKER'
      `,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Worker profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      profile: result.rows[0],
    });

  } catch (error) {
    console.error("Get worker profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch worker profile.",
    });
  }
});

// PUT /api/workers/profile
// Update logged-in worker profile
router.put("/profile", authMiddleware, async (req, res) => {
  const client = await pool.connect();

  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }

    const {
      full_name,
      experience_years,
      description,
      address,
      city,
      profile_image,
    } = req.body;


    if (
      full_name !== undefined &&
      (typeof full_name !== "string" || !full_name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid full name is required.",
      });
    }

    if (
      experience_years !== undefined &&
      (!Number.isInteger(Number(experience_years)) ||
        Number(experience_years) < 0 ||
        Number(experience_years) > 80)
    ) {
      return res.status(400).json({
        success: false,
        message: "Experience must be between 0 and 80 years.",
      });
    }

    for (const field of ["description", "address", "city", "profile_image"]) {
      if (
        req.body[field] !== undefined &&
        req.body[field] !== null &&
        typeof req.body[field] !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be text.`,
        });
      }
    }

    await client.query("BEGIN");

    const userResult = await client.query(
      `SELECT id FROM users WHERE id = $1 AND role = 'WORKER'`,
      [userId]
    );

    if (userResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(403).json({
        success: false,
        message: "Only workers can update worker profiles.",
      });
    }

    if (full_name !== undefined) {
      await client.query(
        `UPDATE users SET full_name = $1 WHERE id = $2`,
        [full_name.trim(), userId]
      );
    }

    const profileResult = await client.query(
      `
      UPDATE worker_profiles
      SET
        experience_years = COALESCE($1, experience_years),
        description = COALESCE($2, description),
        address = COALESCE($3, address),
        city = COALESCE($4, city),
        profile_image = COALESCE($5, profile_image)
      WHERE user_id = $6
      RETURNING *
      `,
      [
        experience_years === undefined ? null : Number(experience_years),
        description === undefined ? null : description,
        address === undefined ? null : address,
        city === undefined ? null : city,
        profile_image === undefined ? null : profile_image,
        userId,
      ]
    );

    if (profileResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(404).json({
        success: false,
        message: "Worker profile not found.",
      });
    }

    await client.query("COMMIT");

    return res.status(200).json({
      success: true,
      message: "Worker profile updated successfully!",
      profile: profileResult.rows[0],
    });

  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Update worker profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update worker profile.",
    });

  } finally {
    client.release();
  }
});

export default router;
