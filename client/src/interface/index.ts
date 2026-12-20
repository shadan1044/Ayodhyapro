export interface Auth {
    user: User | null;
    token: string;
}


export interface User {
    id: string;
    name: string;
    email: string;
    role:string;
}