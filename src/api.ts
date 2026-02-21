import type { Actress } from "./types";

const API_BASE_URL = "http://localhost:333";

export function isActress(value: unknown): value is Actress {
    if (typeof value !== "object" || value === null) return false;

    const objectValue = value as Record<string, unknown>;

    const mostFamousMovies = objectValue.most_famous_movies;

    return (
        typeof objectValue.id === "number" &&
        typeof objectValue.name === "string" &&
        typeof objectValue.birth_year === "number" &&
        (objectValue.death_year === undefined ||
            typeof objectValue.death_year === "number") &&
        typeof objectValue.biography === "string" &&
        typeof objectValue.image === "string" &&
        typeof objectValue.awards === "string" &&
        typeof objectValue.nationality === "string" &&
        Array.isArray(mostFamousMovies) &&
        mostFamousMovies.length === 3 &&
        mostFamousMovies.every((movie) => typeof movie === "string")
    );
}

export async function getActress(id: number): Promise<Actress | null> {
    const response = await fetch(API_BASE_URL + "/actresses/" + id);

    if (response.status === 404) return null;
    if (!response.ok) return null;

    const data: unknown = await response.json();

    if (isActress(data)) return data;

    return null;
}