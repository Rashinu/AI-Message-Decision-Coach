export default function TermsPage() {
    return (
        <div className="container mx-auto py-12 px-4 max-w-3xl prose dark:prose-invert">
            <h1>Terms of Service</h1>
            <p>Last updated: {new Date().toLocaleDateString()}</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing AI Message Decision Coach, you agree to these terms.</p>

            <h2>2. Disclaimer (Not Professional Advice)</h2>
            <p><strong>THIS SERVICE IS FOR ENTERTAINMENT AND INFORMATIONAL PURPOSES ONLY.</strong></p>
            <p>We are not licensed therapists, lawyers, or crisis counselors. The AI advice is generated based on patterns and should not be taken as professional instructions. Use your own judgment.</p>

            <h2>3. User Conduct</h2>
            <p>You agree not to use this service to:</p>
            <ul>
                <li>Harass, stalk, or abuse others.</li>
                <li>Analyze content that is illegal or non-consensual.</li>
            </ul>

            <h2>4. Refunds and Cancellations</h2>
            <p>You may cancel your subscription at any time. Refunds are handled on a case-by-case basis as per our refund policy.</p>

            <h2>5. Limitation of Liability</h2>
            <p>We are not responsible for the outcome of your relationships or conversations based on our analysis.</p>
        </div>
    )
}
