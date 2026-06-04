export abstract class User {
    protected constructor(
        private readonly _id: string,
        private _name: string,
        private _email: string
    ) {}

    get id(): string { return this._id; }
    get name(): string { return this._name; }
    get email(): string { return this._email; }

    abstract getAccessLevel(): string;
}

export class Customer extends User {
    constructor(id: string, name: string, email: string, public licenseNumber: string) {
        super(id, name, email);
    }

    getAccessLevel(): string {
        return "Standard Booking Access";
    }
}

export class Admin extends User {
    constructor(id: string, name: string, email: string, public adminCode: string) {
        super(id, name, email);
    }

    getAccessLevel(): string {
        return "Full System Admin Access";
    }
}