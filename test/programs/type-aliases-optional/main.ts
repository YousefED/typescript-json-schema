import { Color as ShortColor } from "./secondary";

type Color = string;
type Count = number;

export interface MyObject {
    color: Color;
    color2?: Color;
    /** @minimum 1 */
    count?: Count;
    count2: Count;
    short?: ShortColor;
}
