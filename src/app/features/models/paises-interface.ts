export interface PaisesResponse {
    flags:   Flags;
    name:    Name;
    capital: string[];
}

export interface Flags {
    png: string;
    alt: string;
}

export interface Name {
    common:     string;
    official:   string;
}

export interface NativeName {
    official: string;
}
