export const subscriptionMessages = {
  accepted: 'Thanks for signing up. If confirmation is required, check your inbox for an email from Letters from Arjun.',
  invalid: 'Enter a valid email address and confirm that you want to receive the newsletter.',
  limited: 'Too many signup attempts. Give it a minute and try again.',
  unavailable: 'Signup is temporarily unavailable. Please try again later.',
};

export type SubscriptionStatus = keyof typeof subscriptionMessages;
