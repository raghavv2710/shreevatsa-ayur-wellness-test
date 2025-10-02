
import {auth} from "firebase-functions/v2";

// A list of blocked email domains.
// In a real application, you might want to manage this list in a more
// dynamic way (e.g., in a Firestore collection).
const blockedDomains = [
  "10minutemail.com",
  "temp-mail.org",
  "getnada.com",
  "guerrillamail.com",
  "mailinator.com",
];

/**
 * A Cloud Function that triggers before a new user is created.
 * It checks if the user's email domain is in a blocklist of temporary
 * email providers. If it is, the function throws an error, preventing
 * the user's creation.
 */
export const beforecreate = auth.beforeUserCreate((event) => {
  const user = event.data;
  const email = user.email;

  if (email) {
    const domain = email.split("@")[1];
    if (blockedDomains.includes(domain)) {
      throw new auth.AuthError(
        "invalid-email",
        "Disposable email addresses are not allowed.",
      );
    }
  }

  return;
});
