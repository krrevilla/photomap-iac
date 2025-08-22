import { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from "aws-lambda";
import { getCountryList } from "../../src/domain/country";

async function handler(event: APIGatewayProxyEvent, context: Context) {
    const countries = await getCountryList();

    const response: APIGatewayProxyResult = {
        statusCode: 200,
        body: JSON.stringify(countries)
    };

    return response;
}

export { handler }