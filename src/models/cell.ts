import { Board } from "../models/board";

export interface CellProps {
    row: number;
    col: number;
    index: number;
    isMine: boolean;
    hidden: boolean;
    flagged: boolean;
    value: number;
    board?: Board;
}

export class CellData {
    row: number;
    col: number;
    index: number;
    value: number;
    isMine: boolean = false;
    hidden: boolean = true;
    flagged: boolean = false;
    constructor(
        row: number,
        col: number,
        index: number,
        value: number,
        isMine: boolean = false,
        hidden: boolean = true,
        flagged: boolean = false
    ) {
        this.row = row;
        this.col = col;
        this.index = index;
        this.value = value;
        this.isMine = isMine;
        this.hidden = hidden;
        this.flagged = flagged;
    }
}