import { createContext } from "react";
import { Pet } from "./types";

type AdoptedPetContextType = [Pet | null, (adoptedPet: Pet) => void];
const AdoptedPetContext = createContext<AdoptedPetContextType>([
  null,
  () => {},
]);

export default AdoptedPetContext;
