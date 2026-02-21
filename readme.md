# PUNTO 1 — SETTING (progetto + server API locale)
Obiettivo di questo punto: creare un progetto TypeScript “da terminale” (semplice)
creare un server API finto in locale con json-server, così le milestone con GET /actresses funzionano davvero
1) npm init -y (creato package.json)
2) installare i pacchetti necessari (TypeScript + server API locale).Nel terminale, dentro la cartella del progetto, esegui questa riga:  npm i -D typescript ts-node-dev @types/node json-server
3) creare configurazione TypeScript + cartella src + file main.ts
4) npx tsc --init (creato tsconfig.json) E creata cartella src e file src/main.ts


#  Server API locale (json-server)
5) Clona la repo Boolean dentro questa cartella Esegui (sei già nel posto giusto):
git clone https://github.com/boolean-it/resources.git
La repo server è clonata dentro il progetto in /resources
# PUNTO 6- avviare e testare il server locale
1) Entrare nella cartella del server: cd resources-Installare dipendenze: npm install-Avviare il server: npm run start
Base URL: http://localhost:3333
Risorse disponibili: /actors, /actresses, /airports, /animals, /books, /destinations, /politicians, /products, /weathers

# Milestone 1: type alias Person.
1) Dentro la cartella src crea un file nuovo chiamato types.ts Percorso: src/types.ts
2) Dentro la cartella src crea un file nuovo chiamato types.ts
Percorso: src/types.ts
Dentro src/types.ts scrivo il codice:
export type Person = {
id: number;
name: string;
image: string;
};
SPIEGAZIONE = export type Person = { export = “rendo disponibile fuori da questo file”. Così altri file possono importarlo.
type = sto creando un tipo TypeScript (una “regola” su com’è fatto un dato).
Person = nome del tipo (come una “etichetta”). = = “Person è definito come…”
{ = “un oggetto con queste proprietà dentro”.
id: number; id = nome della proprietà.
: = “il tipo di questa proprietà è…”
number = deve essere un numero (tipo 1, 2, 3…).
; = fine di questa proprietà (in TypeScript dentro i tipi si usa spesso il punto e virgola).
name: string; name = proprietà “nome”.
: = “il tipo è…” string = testo, cioè una stringa (“Scarlett Johansson”).
; = fine proprietà.
image: string; image = proprietà che conterrà un testo (di solito un URL o un percorso immagine).
: string = quindi deve essere testo.
; = fine proprietà.
(tutto insieme significa: Person è un oggetto con id, name, image)

# Milestone 2 Crea un type alias Actress che oltre a tutte le proprietà di Person, aggiunge le seguenti proprietà:
most_famous_movies: una tuple di 3 stringhe
awards: una stringa
nationality: una stringa tra un insieme definito di valori.
Le nazionalità accettate sono: American, British, Australian, Israeli-American, South African, French, Indian, Israeli, Spanish, South Korean, Chinese.
Obiettivo
Creare un type alias Actress che: include TUTTE le proprietà di Person
aggiunge: most_famous_movies: tupla di 3 stringhe awards: stringa nationality: una stringa tra valori ammessi.
aggiungo codice e lo spiego
export type Nationality =| "American"| "British" ecc ecc ecc
export type Actress = Person & {
most_famous_movies: [string, string, string];
awards: string;
nationality: Nationality;
};

export type Nationality = export = lo posso usare anche in altri file.
type = definisco un tipo. Nationality = nome del tipo.
= = “Nationality può essere…”.Righe con | "American" ecc. | = significa “oppure”.
"American" (con virgolette) = non è una stringa qualsiasi: è proprio quel valore preciso.
Quindi nationality non può essere “Italiana” o “USA”: deve essere uno di quelli in lista.
export type Actress = Person & { Actress = nuovo tipo.= Person & { ... } = significa:prende TUTTO Persone in più aggiunge le proprietà dentro { }.
& = “unione per combinare oggetti” (tipo “Person più queste cose”).
most_famous_movies: [string, string, string]; most_famous_movies = proprietà. : [string, string, string] = tupla:
esattamente 3 elementi ognuno è una stringa non 2, non 4.
awards: string; awards = testo (una stringa).
Riga: nationality: Nationality; nationality deve essere uno dei valori definiti in Nationality.
Questo è il controllo “a elenco chiuso”.

# Milestone 3 — getActress + type guard isActress
Obiettivo Creare una funzione getActress(id) che fa GET /actresses/:id
Restituisce: un oggetto Actress se esiste ed è valido oppure null se non trovato o struttura non valida
Usare un type guard isActress per verificare la struttura del dato.
1) per ordine e chiarezza mi creo il file api.ts in cui metto il codice
qui sotto la spiegazione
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
____________________________________________*****************____________________
Spiegazione riga per riga 
import type { Actress } from "./types"; import = prendo qualcosa da un altro file.
type = sto importando un tipo (non una funzione).
{ Actress } = il tipo che voglio usare.
from "./types" = dal file types.ts nella stessa cartella (./).
const API_BASE_URL = "http://localhost:333";
const = variabile che non cambia.
API_BASE_URL = nome descrittivo. = assegno un valore. "http://localhost:3333
" = l’indirizzo del server.
export function isActress(value: unknown): value is Actress {
export = la funzione è disponibile anche fuori da questo file.
function = sto creando una funzione. isActress = nome richiesto dalla milestone.
(value: unknown) = arriva un valore “sconosciuto”, può essere qualunque cosa.
: value is Actress = questa è la “type guard”: se ritorna true, TypeScript crede che value sia Actress.
{ inizio del blocco.
if (typeof value !== "object" || value === null) return false;
if = se.typeof value !== "object" = se NON è un oggetto…
|| = oppure. value === null = …oppure è null…
return false = allora non può essere Actress. const objectValue = value as Record<string, unknown>;
const = variabile che non cambia. objectValue = nome chiaro: “valore visto come oggetto”.
= assegno. as = “trattalo come” (serve perché prima era unknown).
Record<string, unknown> = oggetto con chiavi stringa e valori di tipo sconosciuto.
const mostFamousMovies = objectValue.most_famous_movies;
mi salvo la proprietà most_famous_movies in una variabile con un nome chiaro.così dopo la controllo più facilmente.
return ( ... ); return = restituisco true o false.
( ... ) = parentesi solo per rendere più leggibile la condizione lunga.
typeof objectValue.id === "number" controllo che id sia un numero.
typeof objectValue.name === "string" controllo che name sia una stringa.
typeof objectValue.birth_year === "number" controllo che birth_year sia un numero.
(objectValue.death_year === undefined || typeof objectValue.death_year === "number")
death_year è opzionale: o non esiste (undefined) oppure esiste ed è un numero. || = “oppure”.
typeof objectValue.biography === "string" biography deve essere stringa. 
typeof objectValue.image === "string image deve essere stringa.
typeof objectValue.awards === "string" awards deve essere stringa.
typeof objectValue.nationality === "string" nationality deve essere stringa (versione basica, senza lista chiusa).
Array.isArray(mostFamousMovies) controllo che mostFamousMovies sia un array.
mostFamousMovies.length === 3 controllo che ci siano ESATTAMENTE 3 elementi (tupla di 3).
mostFamousMovies.every((movie) => typeof movie === "string"  every = “tutti gli elementi devono rispettare questa regola”.
(movie) = nome del singolo elemento 
typeof movie === "string" = ogni elemento deve essere una stringa. } (fine isActress)
chiude la funzione isActress.
export async function getActress(id: number): Promise<Actress | null> {
export = disponibile fuori.
async = posso usare await.
getActress = nome richiesto dalla milestone. (id: number) = prende un id numerico.
Promise<Actress | null> = ritorna una Promise che diventa Actress oppure null.
const response = await fetch(API_BASE_URL + "/actresses/" + id);fetch = chiamata HTTP.
costruisco l’URL unendo base + "/actresses/" + id
await = aspetto la risposta. if (response.status === 404) return null;
se non trovato, ritorna null (richiesto). if (!response.ok) return null;
se c’è un altro errore (500, 400, ecc.), ritorna null. const data: unknown = await response.json();
leggo il JSON. lo metto unknown perché non mi fido ancora della forma.
if (isActress(data)) return data; uso la type guard: se è una Actress valida, la ritorno.
return null; se non è valida, ritorno null.






































# 📌 Milestone 1
Crea un type alias Person per rappresentare una persona generica.

Il tipo deve includere le seguenti proprietà:

id: numero identificativo, non modificabile
name: nome completo, stringa non modificabile
birth_year: anno di nascita, numero
death_year: anno di morte, numero opzionale
biography: breve biografia, stringa
image: URL dell'immagine, stringa
