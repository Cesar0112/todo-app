import { STATE } from "../enums/state.enum";

export class Todo {
    name: string;
    todo_parent?: Todo = undefined;
    state: STATE = STATE.PENDING;
    description?: string;
    start_date: Date;
    end_date?: Date;
}
