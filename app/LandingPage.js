import { Redirect } from 'expo-router';

// Legacy route kept so old links keep working. The signed-in home (search, routes,
// trips) lives in app/(main)/index.tsx; booking requires an account so tickets can
// be delivered to the user's email.
export default function LandingPage() {
  return <Redirect href="/(main)" />;
}
