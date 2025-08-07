import { QueryFunction } from "@tanstack/react-query";
import { BreedListAPIResponse } from "./APIResponseTypes";
import { Animal } from "./types";

export type FetchBreedListQueryKey = ["breeds", Animal];

const fetchBreedList: QueryFunction<
  BreedListAPIResponse,
  FetchBreedListQueryKey
> = async ({ queryKey }) => {
  const animal = queryKey[1];

  if (!animal) return { animal: "" as Animal, breeds: [] };

  const res = await fetch(
    `http://pets-v2.dev-apis.com/breeds?animal=${animal}`
  );

  if (!res.ok) {
    throw new Error(`breeds ${animal} fetch not ok`);
  }

  return res.json();
};

export default fetchBreedList;
