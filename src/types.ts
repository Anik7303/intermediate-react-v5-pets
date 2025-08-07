export enum EnumAnimal {
  BIRD = "bird",
  CAT = "cat",
  DOG = "dog",
  RABBIT = "rabbit",
  REPTILE = "reptile",
}

export type Animal = `${EnumAnimal}`;

export interface Pet {
  id: number;
  name: string;
  animal: Animal;
  description: string;
  breed: string;
  images: string[];
  city: string;
  state: string;
}
