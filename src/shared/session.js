/**
 * MOCK session. Developer 2 owns Profiles and may replace this module's
 * internals (keep the exported shape). `getPublicAuthor()` is the ONLY thing
 * the forum copies onto a post/comment, and only when it is not anonymous.
 */
export const currentUser = { id: 'user_me', username: 'guest_member', displayName: 'Guest Member' };
export const useCurrentUser = () => currentUser;
export const getPublicAuthor = (user = currentUser) => ({ id: user.id, username: user.username });
