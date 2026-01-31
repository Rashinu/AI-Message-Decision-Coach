import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';
import { sendWelcomeEmail } from '@/lib/email';

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
    const body = await req.text();
    const headersList = await headers();
    const signature = headersList.get('Stripe-Signature');

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature!,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (err: any) {
        console.error(`Webhook signature verification failed.`, err.message);
        return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
    }

    const session = event.data.object as any;

    if (event.type === 'checkout.session.completed') {
        const subscription: any = await stripe.subscriptions.retrieve(session.subscription);
        const userId = session.metadata.userId;
        const userEmail = session.customer_details?.email || session.customer_email;

        await supabaseAdmin
            .from('subscriptions')
            .upsert({
                user_id: userId,
                stripe_customer_id: session.customer,
                stripe_subscription_id: session.subscription,
                plan: 'pro',
                status: subscription.status,
                current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            });

        if (userEmail) {
            await sendWelcomeEmail(userEmail);
        }
    }

    if (event.type === 'customer.subscription.updated') {
        const subscription = event.data.object as any;
        const userId = subscription.metadata.userId; // Ensure metadata is present on subscription object too

        await supabaseAdmin
            .from('subscriptions')
            .update({
                status: subscription.status,
                current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            })
            .eq('stripe_subscription_id', subscription.id);
    }

    if (event.type === 'customer.subscription.deleted') {
        const subscription = event.data.object as any;
        await supabaseAdmin
            .from('subscriptions')
            .update({
                status: 'canceled',
            })
            .eq('stripe_subscription_id', subscription.id);
    }

    return NextResponse.json({ received: true });
}
