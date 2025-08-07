import { QueryFunction, QueryFunctionContext } from "@tanstack/react-query";
import { Animal } from "./types";
import { PetAPIResponse } from "./APIResponseTypes";

export type FetchRequestParams = {
  animal: Animal;
  location: string;
  breed: string;
};
export type FetchSearchQueryKey = ["search", FetchRequestParams];

const fetchSearch: QueryFunction<PetAPIResponse, FetchSearchQueryKey> = async ({
  queryKey,
}) => {
  const { animal, location, breed } = queryKey[1];
  const res = await fetch(
    `http://pets-v2.dev-apis.com/pets?animal=${animal}&location=${location}&breed=${breed}`
  );

  if (!res.ok)
    throw new Error(`pet search not okay: ${animal}, ${location}, ${breed}`);

  return res.json();
};

export default fetchSearch;
