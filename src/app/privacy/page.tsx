export default function PrivacyPage() {
    return (
        <div className="container mx-auto py-12 px-4 max-w-3xl prose dark:prose-invert">
            <h1>Privacy Policy</h1>
            <p>Last updated: {new Date().toLocaleDateString()}</p>

            <h2>1. Introduction</h2>
            <p>Welcome to AI Message Decision Coach. We respect your privacy and are committed to protecting your personal data.</p>

            <h2>2. Data We Collect</h2>
            <p>We collect minimal data to provide our service:</p>
            <ul>
                <li><strong>Input Data:</strong> Messages you paste for analysis. These are processed by our AI provider (OpenAI) and are NOT stored permanently in our database. We only store the analysis result metadata or anonymized metrics if needed.</li>
                <li><strong>Account Data:</strong> If you sign up, we store your email and subscription status via Supabase and Stripe.</li>
                <li><strong>Usage Data:</strong> We track how many analyses you perform to enforce plan limits.</li>
            </ul>

            <h2>3. How We Use Your Data</h2>
            <p>We use your data solely to:</p>
            <ul>
                <li>Provide the message analysis service.</li>
                <li>Manage your subscription and billing.</li>
                <li>Improve the quality of our AI prompts (using anonymized aggregate data).</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>We use industry-standard encryption. Payments are processed by Stripe; we never see your full credit card number.</p>

            <h2>5. Contact Us</h2>
            <p>If you have questions, please contact support.</p>
        </div>
    )
}
