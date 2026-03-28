import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactForm {
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface backendInterface {
    getAllContactForms(): Promise<Array<ContactForm>>;
    getMyContactForm(): Promise<ContactForm>;
    initializeAdmin(): Promise<void>;
    isAdmin(): Promise<boolean>;
    removeContactForm(): Promise<void>;
    submitContactForm(firstName: string, lastName: string, email: string, phone: string, message: string): Promise<void>;
}
