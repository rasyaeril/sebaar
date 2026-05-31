class NotificationModel {
  constructor(db) {
    this.db = db;
  }

  async createNotification({ userId, type, title, body }) {
    const sql = `INSERT INTO notifications (user_id, type, title, body) VALUES ($1, $2, $3, $4) RETURNING *`;
    const { rows } = await this.db.query(sql, [userId, type, title, body]);
    return rows[0];
  }

  async getNotifications(userId) {
    const { rows } = await this.db.query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return rows;
  }

  async markRead(notificationId) {
    const sql = 'UPDATE notifications SET is_read = true WHERE id = $1 RETURNING *';
    const { rows } = await this.db.query(sql, [notificationId]);
    return rows[0];
  }
}

module.exports = NotificationModel;
