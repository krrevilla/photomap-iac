import { eq } from 'drizzle-orm';
import { dbClient, CountrySelect, countries } from '../../orm';

export const getCountryById = async (id: string): Promise<CountrySelect | null> => {
    const result = await dbClient
        .select()
        .from(countries)
        .where(eq(countries.id, id))
        .limit(1);

    return result[0] ?? null;
};

export const getCountryList = async (): Promise<CountrySelect[]> => {
    const result = await dbClient.select().from(countries);

    return result;
};
