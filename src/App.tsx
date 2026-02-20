import Dogs from "./components/dogs";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type { Dog } from "./interfaces/dog";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    border: 5px saddlebrown solid;
`;

export default function App() {

    const [data, setData] = useState<Dog[]>([]);

    useEffect(() => {

        async function fetchData(): Promise<void> {

            const rawData = await fetch(
                "https://dog.ceo/api/breeds/image/random/6"
            );

            const json = await rawData.json();

            const dogs: Dog[] = json.message.map(
                (url: string, index: number) => ({
                    id: index + 1,
                    image: url,
                    breed: url.split("/breeds/")[1].split("/")[0]
                })
            );

            setData(dogs);

        }

        fetchData()
            .then(() => console.log("Dogs fetched successfully"))
            .catch((e: Error) =>
                console.log("Fetch error:", e)
            );

    }, []);

    return (

        <ParentDiv>

            <Dogs data={data} />

        </ParentDiv>

    );

}