// messaging/handlers/applicationHandler.js
import pool from '../../config/database.js';
import { sendMail } from '../../email/mailer.js';
import { applicationNotificationTemplate } from '../../email/templates/applicationNotification.js';

export const handleApplicationCreated = async (applicationId) => {
  const result = await pool.query(
    `SELECT
       a.id             AS application_id,
       a.created_at     AS applied_at,
       u.name           AS applicant_name,
       u.email          AS applicant_email,
       j.title          AS job_title,
       owner.email      AS owner_email
     FROM applications a
     JOIN users u        ON u.id = a.user_id
     JOIN jobs j         ON j.id = a.job_id
     JOIN companies c    ON c.id = j.company_id
     JOIN users owner    ON owner.id = c.user_id
     WHERE a.id = $1`,
    [applicationId]
  );

  if (result.rows.length === 0) {
    console.warn(`[Handler] Application ${applicationId} not found in DB`);
    return;
  }

  const {
    applicant_name,
    applicant_email,
    job_title,
    owner_email,
    applied_at,
  } = result.rows[0];

  const { subject, html } = applicationNotificationTemplate({
    applicantName: applicant_name,
    applicantEmail: applicant_email,
    jobTitle: job_title,
    appliedAt: applied_at,
  });

  await sendMail({ to: owner_email, subject, html });

  console.log(`[Handler] Notification sent to ${owner_email} for application ${applicationId}`);
};