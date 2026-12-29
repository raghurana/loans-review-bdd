const local = process.env.NODE_ENV === 'development';

export const backendUrl = process.env.NEXT_PUBLIC_AMPLIFY_URL || (local ? 'http://localhost:3001' : '');
export const publishableKey = process.env.NEXT_PUBLIC_AMPLIFY_KEY || (local ? 'hpk_v1.local' : '');
