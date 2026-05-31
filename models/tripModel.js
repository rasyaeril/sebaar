class TripModel {
  constructor(db) {
    this.db = db;
  }

  async createTrip({ userId, title, destination, start_date, end_date, status, notes, budget, spent, cover_emoji, category, is_public, latitude, longitude }) {
    const sql = `INSERT INTO trips
      (user_id, title, destination, start_date, end_date, status, notes, budget, spent, cover_emoji, category, is_public, latitude, longitude)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      RETURNING *`;

    const { rows } = await this.db.query(sql, [
      userId,
      title,
      destination,
      start_date || null,
      end_date || null,
      status || 'upcoming',
      notes || '',
      budget || 0,
      spent || 0,
      cover_emoji || '✈️',
      category || 'travel',
      is_public || false,
      latitude || null,
      longitude || null,
    ]);
    return rows[0];
  }

  async getTripById(tripId) {
    const { rows } = await this.db.query('SELECT * FROM trips WHERE id = $1', [tripId]);
    return rows[0];
  }

  async getTripsByUser(userId, status) {
    let sql = 'SELECT * FROM trips WHERE user_id = $1';
    const params = [userId];
    if (status && ['upcoming', 'ongoing', 'completed', 'cancelled'].includes(status)) {
      sql += ' AND status = $2';
      params.push(status);
    }
    sql += ' ORDER BY start_date NULLS LAST, created_at DESC';
    const { rows } = await this.db.query(sql, params);
    return rows;
  }

  async updateTrip(tripId, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    for (const key of ['title', 'destination', 'start_date', 'end_date', 'status', 'notes', 'budget', 'spent', 'cover_emoji', 'category', 'is_public', 'latitude', 'longitude']) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx}`);
        values.push(data[key]);
        idx += 1;
      }
    }

    if (!fields.length) {
      return this.getTripById(tripId);
    }

    values.push(tripId);
    const sql = `UPDATE trips SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${idx} RETURNING *`;
    const { rows } = await this.db.query(sql, values);
    return rows[0];
  }

  async deleteTrip(tripId) {
    await this.db.query('DELETE FROM trips WHERE id = $1', [tripId]);
    return { id: tripId };
  }

  async countTripsByStatus(userId) {
    const sql = `SELECT status, COUNT(*) AS count FROM trips WHERE user_id = $1 GROUP BY status`;
    const { rows } = await this.db.query(sql, [userId]);
    return rows.reduce((acc, row) => ({ ...acc, [row.status]: parseInt(row.count, 10) }), {});
  }
}

module.exports = TripModel;
