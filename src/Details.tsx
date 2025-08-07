import { useQuery } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdoptedPetContext from "./AdoptedPetContext";
import { PetAPIResponse } from "./APIResponseTypes";
import Carousel from "./Carousel";
import ErrorBoundary from "./ErrorBoundary";
import fetchPet, { FetchPetQueryKey } from "./fetchPet";
import Modal from "./Modal";

const Details = (): JSX.Element => {
  const { id } = useParams();
  if (!id) throw new Error('No "id" generated!');

  const [showModal, setShowModal] = useState<boolean>(false);
  const navigate = useNavigate();
  const results = useQuery<
    PetAPIResponse,
    Error,
    PetAPIResponse,
    FetchPetQueryKey
  >(["details", id], fetchPet);
  const [_, setAdoptedPet] = useContext(AdoptedPetContext);

  if (results.isLoading) {
    return (
      <div className="loading-pane">
        <h2 className="loader">🌀</h2>
      </div>
    );
  }

  if (!results.data || !results.data.pets) throw new Error("No pets!!");

  const pet = results.data.pets[0];

  return (
    <div className="details">
      <Carousel images={pet.images} />
      <div>
        <h1>{pet.name}</h1>
        <h2>{`${pet.animal} — ${pet.breed} — ${pet.city}, ${pet.state}`}</h2>
        <button onClick={() => setShowModal(true)}>Adopt {pet.name}</button>
        <p>{pet.description}</p>
        {showModal ? (
          <Modal>
            <div>
              <h1>Would you like to adopt {pet.name}?</h1>
              <div className="buttons">
                <button
                  onClick={() => {
                    setAdoptedPet(pet);
                    navigate("/");
                  }}
                >
                  Yes
                </button>
                <button onClick={() => setShowModal(false)}>No</button>
              </div>
            </div>
          </Modal>
        ) : null}
      </div>
    </div>
  );
};

export default function DetailsErrorBoundary(): JSX.Element {
  return (
    <ErrorBoundary>
      <Details />
    </ErrorBoundary>
  );
}
