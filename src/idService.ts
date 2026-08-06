const IDENT_URI = 'https://ident.mygaru.com/v2/id';

interface IdentResponse {
    carrier: string;
    otp: string;
}

export function getMygaruResponse(partnerId?: string, igraph?: Record<string, string>): Promise<{ otp: string, carrier: string }> {
    const uri = new URL(IDENT_URI);
    if (partnerId) {
        uri.searchParams.append('partner_id', partnerId);
    }
    if (igraph) {
        for (const source in igraph) {
            if (Object.prototype.hasOwnProperty.call(igraph, source)) {
                uri.searchParams.append('igraph_' + source, igraph[source]);
            }
        }
    }
    return fetch(uri.toString(), {
        method: 'GET',
        credentials: 'include',
    })
        .then(res => res.json())
        .then(({otp, carrier}: IdentResponse) => {
            return {otp, carrier};
        })
}

