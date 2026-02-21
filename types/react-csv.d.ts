declare module "react-csv" {
    import * as React from "react";

    export interface CSVLinkProps
        extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
        data: any;
        headers?: { label: string; key: string }[];
        filename?: string;
        separator?: string;
        enclosingCharacter?: string;
    }

    export const CSVLink: React.FC<CSVLinkProps>;
}
