import { createClient } from '@/lib/supabase/server';

const FREE_LIMIT = 3;

export type UsageStatus = {
    allowed: boolean;
    remaining: number;
    plan: 'free' | 'pro' | 'premium';
    isLimitReached: boolean;
};

export async function checkUsageAndPlan(userId?: string): Promise<UsageStatus> {
    const supabase = await createClient(); // Await the async function

    // 1. If no user, they are "anonymous" for now (or we force login).
    // For this MVP, let's assume we might rely on a temporary ID or just block if not logged in?
    // The spec says: "Auth (optional in MVP but recommended)". 
    // Let's assume we rely on Supabase Auth.

    // Check if user is logged in
    const { data: { user } } = await supabase.auth.getUser();

    // If not logged in, we can either block or allow a few "cookie-based" (not secure) or just require login.
    // The spec says Phase 3: "Add auth (email magic link) ... user can sign in".
    // So we will assume we check against the logged-in user.

    if (!user) {
        // For now, allow 1 demo use without login? 
        // Or strictly follow spec "Usage is limited for free users".
        // Let's say if no user, return 0 remaining to force login?
        // Actually, let's allow a "guest" mode if we wanted, but spec implies DB tracking.
        // Let's return a special case or just treat as free with 0 allowed if we want to force login first.
        // For simplicity: If not logged in -> Treat as 'free' with 0 usage allowed (Force Login for MVP security).
        return { allowed: false, remaining: 0, plan: 'free', isLimitReached: true };
    }

    // 2. Check Subscription
    const { data: subscription } = await supabase
        .from('subscriptions')
        .select('status, plan')
        .eq('user_id', user.id)
        .in('status', ['active', 'trialing'])
        .maybeSingle();

    if (subscription) {
        return { allowed: true, remaining: 9999, plan: subscription.plan as any, isLimitReached: false };
    }

    // 3. Check Usage Count for Free User
    const { count } = await supabase
        .from('usage_events')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('event_type', 'analysis');

    const used = count || 0;
    const remaining = Math.max(0, FREE_LIMIT - used);

    return {
        allowed: used < FREE_LIMIT,
        remaining,
        plan: 'free',
        isLimitReached: used >= FREE_LIMIT
    };
}

export async function trackUsage(userId: string, eventType: string = 'analysis') {
    const supabase = await createClient();
    await supabase.from('usage_events').insert({
        user_id: userId,
        event_type: eventType,
    });
}
