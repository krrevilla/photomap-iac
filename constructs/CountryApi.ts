import { AuthorizationType, LambdaIntegration, Resource, TokenAuthorizer } from "aws-cdk-lib/aws-apigateway";
import { Runtime } from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import { join } from "path";

interface CountryApiProps {
  api: Resource;
  authorizer: TokenAuthorizer;
}

const countryLambdasPath = join(__dirname, "..", "lambdas", "country");
const commonEnv = {
  DB_HOST: process.env.DB_HOST!,
  DB_PORT: process.env.DB_PORT!,
  DB_DATABASE: process.env.DB_DATABASE!,
  DB_USERNAME: process.env.DB_USERNAME!,
  DB_PASSWORD: process.env.DB_PASSWORD!,
};

export class CountryApi extends Construct {
  constructor(scope: Construct, id: string, props: CountryApiProps) {
    super(scope, id);

    const getCountryListFn = new NodejsFunction(this, "GetCountryListFn", {
      runtime: Runtime.NODEJS_22_X,
      entry: join(countryLambdasPath, "get-country-list.ts"),
      handler: "handler",
      environment: commonEnv,
    });

    const getCountryFn = new NodejsFunction(this, "GetCountryFn", {
      runtime: Runtime.NODEJS_22_X,
      entry: join(countryLambdasPath, "get-country.ts"),
      environment: commonEnv,
    });

    const country = props.api.addResource("country");

    // GET - Country List
    country.addMethod("GET", new LambdaIntegration(getCountryListFn), {
      authorizer: props.authorizer,
      authorizationType: AuthorizationType.CUSTOM,
    });

    // GET - Country by ID
    const countryById = country.addResource("{id}");
    countryById.addMethod("GET", new LambdaIntegration(getCountryFn), {
      authorizer: props.authorizer,
      authorizationType: AuthorizationType.CUSTOM,
    });
  }
}
