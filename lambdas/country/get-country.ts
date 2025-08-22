import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from "aws-lambda";
import { getCountryById } from "../../src/domain/country";
import { ApiError, ErrorName } from "../../src/utils/error-handler";

async function handler(event: APIGatewayProxyEvent, context: Context) {
  const id = event.pathParameters?.id;

  if (!id) {
    throw new ApiError({ status: 400, errorName: ErrorName.INVALID_REQUEST, message: 'ID is required.' })
  }

  const country = await getCountryById(id!);

  if (!country) {
    throw new ApiError({
      status: 404,
      errorName: ErrorName.RESOURCE_NOT_FOUND,
      message: `Country does not exist with id ${id}`
    });
  }
  
  const response: APIGatewayProxyResult = {
    statusCode: 200,
    body: JSON.stringify(country),
  };

  return response;
}

export { handler };
