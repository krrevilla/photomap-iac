import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { RestApi } from 'aws-cdk-lib/aws-apigateway';
import { CountryApi } from '../constructs/CountryApi';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class PhotomapApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const api = new RestApi(this, "PhotomapApi")

    new CountryApi(this, "CountryApi", { api });
  }
}
