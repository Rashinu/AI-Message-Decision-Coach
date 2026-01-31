import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string, name: string = 'User') {
    try {
        await resend.emails.send({
            from: 'onboarding@resend.dev', // Can update this if user verifies domain
            to: email,
            subject: 'Welcome to DecisionCoach Pro!',
            html: `
        <h1>Welcome aboard, ${name}!</h1>
        <p>You now have unlimited access to AI Message Analysis.</p>
        <p>Go ahead and analyze your messages without limits.</p>
        <br/>
        <a href="${process.env.NEXT_PUBLIC_URL}/app">Go to App</a>
      `
        });
        console.log(`Welcome email sent to ${email}`);
    } catch (error) {
        console.error('Failed to send welcome email:', error);
    }
}
