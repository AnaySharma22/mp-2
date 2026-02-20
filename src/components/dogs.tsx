import styled from "styled-components";
import type { Dog } from "../interfaces/dog";

const AllDogsDiv = styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    background-color: sandybrown;
`;

const SingleDogDiv = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: peachpuff;
    border: 3px saddlebrown solid;
    font: italic small-caps bold calc(2px + 1vw) sans-serif;
    text-align: center;
`;

export default function Dogs(props: { data: Dog[] }) {

    return (

        <AllDogsDiv>

            {props.data.map((dog: Dog) => (

                <SingleDogDiv key={dog.id}>

                    <h2>Dog #{dog.id}</h2>
                    <p>Breed: {dog.breed}</p>

                    <img
                        src={dog.image}
                        alt="Random Dog"
                        width="100%"
                    />

                </SingleDogDiv>

            ))}

        </AllDogsDiv>

    );

}