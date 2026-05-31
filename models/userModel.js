class UserModel {
  constructor(db) {
    this.db = db;
  }

  async createUser({ email, username, passwordHash, fullName, bio, phone, city, country, avatarInitials, language }) {
    const sql = `INSERT INTO users
      (email, username, password, full_name, bio, phone, city, country, avatar_initials, language_preference)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *`;

    const { rows } = await this.db.query(sql, [
      email,
      username,
      passwordHash,
      fullName,
      bio || '',
      phone || '',
      city || '',
      country || '',
      avatarInitials || this.makeInitials(fullName || username),
      language || 'id',
    ]);
    return rows[0];
  }

  async findByEmailOrUsername(identifier) {
    const sql = `SELECT * FROM users WHERE email = $1 OR username = $1`;
    const { rows } = await this.db.query(sql, [identifier]);
    return rows[0];
  }

  async getById(userId) {
    const sql = `SELECT id, email, username, full_name, bio, phone, city, country, avatar_initials, language_preference, is_active, join_date, last_login, created_at, updated_at
      FROM users
      WHERE id = $1`;
    const { rows } = await this.db.query(sql, [userId]);
    return rows[0];
  }

  async updateProfile(userId, data) {
    const fields = [];
    const values = [];
    let index = 1;

    for (const key of ['full_name', 'bio', 'phone', 'city', 'country', 'language_preference']) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${index}`);
        values.push(data[key]);
        index += 1;
      }
    }

    if (!fields.length) {
      return this.getById(userId);
    }

    values.push(userId);
    const sql = `UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${index} RETURNING *`;
    const { rows } = await this.db.query(sql, values);
    return rows[0];
  }

  async setLastLogin(userId) {
    const sql = `UPDATE users SET last_login = NOW() WHERE id = $1`;
    await this.db.query(sql, [userId]);
  }

  async getStats(userId) {
    const sql = `SELECT
        COUNT(*) FILTER (WHERE status = 'upcoming') AS upcoming,
        COUNT(*) FILTER (WHERE status = 'ongoing') AS ongoing,
        COUNT(*) FILTER (WHERE status = 'completed') AS completed,
        COUNT(*) AS total
      FROM trips
      WHERE user_id = $1`;
    const { rows } = await this.db.query(sql, [userId]);
    return rows[0];
  }

  makeInitials(name) {
    return (name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'SB';
  }
}

module.exports = UserModel;
