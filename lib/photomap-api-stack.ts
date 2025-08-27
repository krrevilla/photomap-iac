import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { Runtime } from 'aws-cdk-lib/aws-lambda';
import { RestApi, TokenAuthorizer } from 'aws-cdk-lib/aws-apigateway';
import { CountryApi } from '../constructs/CountryApi';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { join } from 'path';

export class PhotomapApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Authorizer
    const authorizerFn = new NodejsFunction(this, "Auth0AuthorizerFn", {
      runtime: Runtime.NODEJS_22_X,
      entry: join(__dirname, "..", "lambdas", "auth", "authorizer.ts"),
      handler: "handler",
      environment: {
        AUTH0_ISSUER: process.env.AUTH0_ISSUER!, 
        AUTH0_AUDIENCE: process.env.AUTH0_AUDIENCE!, 
      }
    })
    const authorizer = new TokenAuthorizer(this, "Auth0Authorizer", {
      handler: authorizerFn,
      identitySource: "method.request.header.Authorization"
    })

    const baseApi = new RestApi(this, "PhotomapApi")
    const api = baseApi.root.addResource("api");

    new CountryApi(this, "CountryApi", { api, authorizer });
  }
}
