// The token is after the # in the link, because browsers never send that part to a server
export const tokenFromHash = (hash: string): string =>
    new URLSearchParams(hash.slice(1)).get("token") ?? ""
