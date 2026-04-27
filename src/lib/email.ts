import { Resend } from 'resend';

/**
 * Initialize Resend client.
 * Requires RESEND_API_KEY in environment variables.
 */
export const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Sends a voting receipt email to the student.
 * @param email - Student's @upsamail.edu.gh address
 * @param receiptId - Unique cryptographic receipt ID
 * @param electionTitle - Title of the election
 */
export async function sendVotingReceipt(
  email: string,
  receiptId: string,
  electionTitle: string
) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'UPSA E-Voting <receipts@upsavotes.edu.gh>',
      to: [email],
      subject: `Voting Receipt: ${electionTitle}`,
      html: `
        <div style="font-family: sans-serif; padding: 40px; color: #003366;">
          <h1 style="color: #003366; border-bottom: 2px solid #FFCC00; padding-bottom: 10px;">UPSA E-Voting Receipt</h1>
          <p>Thank you for participating in the <strong>${electionTitle}</strong>.</p>
          <div style="background: #f4f4f4; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p style="margin: 0; font-size: 12px; color: #666; text-transform: uppercase;">Receipt ID</p>
            <p style="margin: 5px 0 0 0; font-family: monospace; font-size: 18px; font-weight: bold;">${receiptId}</p>
          </div>
          <p style="font-size: 14px; color: #666;">This receipt serves as proof that your vote has been securely and anonymously recorded. Please keep it for your records.</p>
        </div>
      `,
    });

    if (error) {
      console.error('Failed to send email:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Email service error:', error);
    return { success: false, error };
  }
}
