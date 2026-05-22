export const applicationNotificationTemplate = ({
  applicantName,
  applicantEmail,
  jobTitle,
  appliedAt,
}) => ({
  subject: `New Application Received for "${jobTitle}"`,
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>📋 New Job Application</h2>
      <p>You have received a new application for the position <strong>${jobTitle}</strong>.</p>
      <table>
        <tr>
          <td><strong>Applicant Name</strong></td>
          <td>${applicantName}</td>
        </tr>
        <tr>
          <td><strong>Applicant Email</strong></td>
          <td>${applicantEmail}</td>
        </tr>
        <tr>
          <td><strong>Applied At</strong></td>
          <td>${new Date(appliedAt).toLocaleString('id-ID')}</td>
        </tr>
      </table>
      <p>Please log in to your dashboard to review this application.</p>
    </div>
  `,
});