//type alias Person
export type Person = {
    id: number;
    name: string;
    image: string;
    birth_year: number;
    death_year?: number;
    biography: string;
};
export type Nationality =
    | "American" | "British" | "Australian" | "Israeli-American" | "South African" | "French" | "Indian" | "Israeli" | "Spanish" | "South Korean" | "Chinese";
export type Actress = Person & {
    most_famous_movies: [string, string, string];
    awards: string;
    nationality: Nationality;
};

//getActress + type guard isActress
