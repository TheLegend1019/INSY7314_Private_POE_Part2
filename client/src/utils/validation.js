export const patterns = {
    name: /^[A-Za-z ,.'-]{2,60}$/,
    swift: /^[A-Z0-9]{8}([A-Z0-9]{3})?$/,
    iban: /^[A-Z0-9]{10,34}$/,
    currency: /^[A-Z]{3}$/,
    amount: /^(?:0|[1-9]\d{0,12})(?:\.\d{1,2})?$/,
    reference: /^[A-Za-z0-9 ,.'\-]{0,140}$/,
    username: /^[A-Za-z0-9_.-]{3,32}$/
};
