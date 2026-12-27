/** @minLength 2 */
type Word = string;

/** @pattern ^[A-Z]{2}$ */
type Country = string;

export type Pair = [Word, Word];
export type Rows = [Word, Country, string][];

export interface Locations {
    names: Array<Word>;
    codes: Array<Country>;
    route?: [origin: Word, ...stops: Country[]];
}
