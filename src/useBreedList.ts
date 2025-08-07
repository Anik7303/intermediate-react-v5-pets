import { QueryStatus, useQuery } from "@tanstack/react-query";
import { BreedListAPIResponse } from "./APIResponseTypes";
import fetchBreedList, { FetchBreedListQueryKey } from "./fetchBreedList";
import { Animal } from "./types";

export default function useBreedList(animal: Animal): [string[], QueryStatus] {
  const results = useQuery<
    BreedListAPIResponse,
    Error,
    BreedListAPIResponse,
    FetchBreedListQueryKey
  >(["breeds", animal], fetchBreedList);

  return [results.data?.breeds ?? [], results.status];
}
