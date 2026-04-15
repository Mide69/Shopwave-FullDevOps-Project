import { Amplify } from "aws-amplify";

/** Configure Amplify with Cognito — called once at app root */
export function configureAmplify() {
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID!,
        userPoolClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
        loginWith: { email: true },
      },
    },
  });
}
