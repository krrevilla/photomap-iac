import { APIGatewayTokenAuthorizerEvent, Context, StatementEffect } from "aws-lambda";
import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";

const client = jwksClient({
  cache: true,
  rateLimit: true,
  jwksRequestsPerMinute: 10,
  jwksUri: `${process.env.AUTH0_ISSUER}.well-known/jwks.json`,
});

const getPolicyDocument = (effect: StatementEffect, resource: string) => {
  const policyDocument = {
    Version: '2012-10-17',
    Statement: [
      {
        Action: 'execute-api:Invoke',
        Effect: effect,
        Resource: resource,
      },
    ],
  };

  return policyDocument;
};

async function handler(
  event: APIGatewayTokenAuthorizerEvent,
  context: Context
) {
  try {
    const token = event.authorizationToken?.replace("Bearer ", "");

    if (!token) {
      throw Error("Unauthorized Request");
    }

    const decoded = jwt.decode(token, { complete: true });

    if (!decoded) {
      throw Error("Unauthorized Request");
    }

    const key = await client.getSigningKey(decoded.header.kid);
    const signingKey = key?.getPublicKey();
    const verifyDecoded = jwt.verify(token, signingKey, {
      audience: process.env.AUTH0_AUDIENCE,
      issuer: process.env.AUTH0_ISSUER,
    });

    return {
      principalId: verifyDecoded.sub!,
      policyDocument: getPolicyDocument('Allow', event.methodArn),
      context: { user: verifyDecoded.sub },
    };
  } catch {
    return {
      principalId: '*',
      policyDocument: getPolicyDocument('Deny', event.methodArn),
      context: {},
    };
  }
}

export { handler };
