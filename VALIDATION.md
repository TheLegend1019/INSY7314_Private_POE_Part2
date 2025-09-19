# Validation Allow-Lists

- Name: `^[A-Za-z ,.'-]{2,60}$`
- SWIFT/BIC: `^[A-Z0-9]{8}([A-Z0-9]{3})?$`
- IBAN/account: `^[A-Z0-9]{10,34}$`
- Currency: `^[A-Z]{3}$`
- Amount: `^(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?$`
- Reference: `^[A-Za-z0-9 ,.'\\-]{0,140}$`

Server-side also performs IBAN mod-97 checksum validation in addition to the regex format check.

These patterns and checks reduce injection and malformed input risks by whitelisting expected formats and validating checksums where applicable.
