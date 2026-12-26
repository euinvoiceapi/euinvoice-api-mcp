// Generated from the public OpenAPI document. Run npm run contract:update to refresh.
export const invoiceSchemas = {
  "InputInvoiceDto": {
    "type": "object",
    "properties": {
      "invoiceTypeCode": {
        "type": "string",
        "description": "Invoice type code (BT-3); defaults to 380 (invoice). Use 381 for a credit note.",
        "default": "380",
        "enum": [
          "380",
          "381"
        ]
      },
      "invoiceNumber": {
        "type": "string",
        "description": "Unique invoice identifier assigned by the seller.",
        "minLength": 1,
        "maxLength": 50
      },
      "precedingInvoiceReference": {
        "type": "string",
        "description": "Reference to the preceding invoice (BT-25); required when invoiceTypeCode is 381.",
        "minLength": 1,
        "maxLength": 256
      },
      "issueDate": {
        "type": "string",
        "description": "Invoice issue date in YYYY-MM-DD format.",
        "minLength": 1,
        "format": "date"
      },
      "seller": {
        "description": "The supplier legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "sellerTaxRegistrationId": {
        "type": "string",
        "description": "Seller tax registration identifier (BT-32), such as a German Steuernummer. Supply as text in this field, not in seller.vatId (BT-31). For generation, BT-32 alone does not satisfy BR-CO-26; this API does not accept BT-29 or BT-30 as generation inputs.",
        "minLength": 1,
        "maxLength": 256,
        "pattern": "\\S"
      },
      "buyer": {
        "description": "The customer legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "buyerReference": {
        "type": "string",
        "description": "Required buyer reference (BT-10); use the Leitweg-ID for a public-sector buyer when applicable.",
        "minLength": 1,
        "maxLength": 256
      },
      "purchaseOrderReference": {
        "type": "string",
        "description": "Buyer purchase order reference (BT-13).",
        "minLength": 1,
        "maxLength": 256
      },
      "contractReference": {
        "type": "string",
        "description": "Contract reference (BT-12).",
        "minLength": 1,
        "maxLength": 256
      },
      "projectReference": {
        "type": "string",
        "description": "Project reference (BT-11). Not supported for credit notes because UBL CreditNote has no BT-11 element.",
        "minLength": 1,
        "maxLength": 256
      },
      "actualDeliveryDate": {
        "type": "string",
        "description": "Actual delivery or service date (BT-72), in YYYY-MM-DD format.",
        "format": "date"
      },
      "invoicingPeriod": {
        "description": "Optional invoicing period (BG-14).",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "startDate": {
                "type": "string",
                "description": "Start date of the invoicing period (BT-73), in YYYY-MM-DD format.",
                "format": "date"
              },
              "endDate": {
                "type": "string",
                "description": "End date of the invoicing period (BT-74), in YYYY-MM-DD format.",
                "format": "date"
              }
            },
            "required": [
              "startDate",
              "endDate"
            ]
          }
        ]
      },
      "sellerContact": {
        "description": "Seller contact details required by XRechnung.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the seller contact for invoice questions.",
                "minLength": 1,
                "maxLength": 200
              },
              "telephone": {
                "type": "string",
                "description": "Telephone number for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 50
              },
              "electronicMail": {
                "type": "string",
                "description": "Email address for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 254,
                "format": "email"
              }
            },
            "required": [
              "name",
              "telephone",
              "electronicMail"
            ]
          }
        ]
      },
      "payment": {
        "description": "Payment means and payee account details.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "meansCode": {
                "type": "string",
                "description": "UN/CEFACT payment means code.",
                "minLength": 1,
                "maxLength": 3,
                "pattern": "^[0-9]{1,3}$"
              },
              "payeeAccountIdentifier": {
                "type": "string",
                "description": "Payee bank account identifier for the selected payment means.",
                "minLength": 1,
                "maxLength": 34
              },
              "paymentTerms": {
                "type": "string",
                "description": "Optional human-readable payment terms.",
                "minLength": 1,
                "maxLength": 500
              }
            },
            "required": [
              "meansCode",
              "payeeAccountIdentifier"
            ]
          }
        ]
      },
      "currency": {
        "type": "string",
        "description": "ISO 4217 three-letter currency code.",
        "example": "EUR",
        "minLength": 3,
        "pattern": "^[A-Z]{3}$"
      },
      "allowances": {
        "description": "Invoice-level allowances (BG-20), each assigned to a VAT category and rate.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "amount": {
              "type": "string",
              "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "baseAmount": {
              "type": "string",
              "description": "Optional base amount used to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "percentage": {
              "type": "string",
              "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 6,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "reason": {
              "type": "string",
              "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
              "minLength": 1,
              "maxLength": 250
            },
            "reasonCode": {
              "type": "string",
              "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
            },
            "vatCategory": {
              "type": "string",
              "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            }
          },
          "required": [
            "amount"
          ]
        }
      },
      "charges": {
        "description": "Invoice-level charges (BG-21), each assigned to a VAT category and rate.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "amount": {
              "type": "string",
              "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "baseAmount": {
              "type": "string",
              "description": "Optional base amount used to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "percentage": {
              "type": "string",
              "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 6,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "reason": {
              "type": "string",
              "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
              "minLength": 1,
              "maxLength": 250
            },
            "reasonCode": {
              "type": "string",
              "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
            },
            "vatCategory": {
              "type": "string",
              "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            }
          },
          "required": [
            "amount"
          ]
        }
      },
      "items": {
        "description": "One or more invoiced line items.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "description": {
              "type": "string",
              "description": "Human-readable description of the invoiced goods or services.",
              "minLength": 1,
              "maxLength": 1000
            },
            "quantity": {
              "type": "string",
              "description": "Positive quantity represented as a decimal string with up to 8 fractional digits.",
              "minLength": 1,
              "pattern": "^(?=.*[1-9])(?:0|[1-9]\\d*)(?:\\.\\d{1,8})?$"
            },
            "unitCode": {
              "type": "string",
              "description": "Uppercase unit-of-measure code.",
              "minLength": 1,
              "pattern": "^[A-Z0-9]{1,3}$"
            },
            "unitPrice": {
              "type": "string",
              "description": "Net unit price represented as a decimal string with up to 4 fractional digits.",
              "minLength": 1,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,4})?$"
            },
            "vatCategory": {
              "type": "string",
              "description": "EN 16931 VAT category code for the line item.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate from 0 to 100, represented as a decimal string with up to 2 fractional digits.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "taxExemptionReason": {
              "type": "string",
              "description": "VAT exemption or reverse-charge reason text (BT-120) for the line tax category.",
              "minLength": 1,
              "maxLength": 250
            },
            "taxExemptionReasonCode": {
              "type": "string",
              "description": "VAT exemption or reverse-charge reason code (BT-121), such as VATEX-EU-AE.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^VATEX-[A-Z0-9]+(?:-[A-Z0-9]+)*$"
            },
            "allowances": {
              "description": "Optional discounts applied to this line before invoice-level allowances.",
              "minItems": 1,
              "maxItems": 100,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "amount": {
                    "type": "string",
                    "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "baseAmount": {
                    "type": "string",
                    "description": "Optional base amount used to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "percentage": {
                    "type": "string",
                    "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 6,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  },
                  "reason": {
                    "type": "string",
                    "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
                    "minLength": 1,
                    "maxLength": 250
                  },
                  "reasonCode": {
                    "type": "string",
                    "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
                    "minLength": 1,
                    "maxLength": 35,
                    "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
                  },
                  "vatCategory": {
                    "type": "string",
                    "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "enum": [
                      "S",
                      "Z",
                      "E",
                      "AE",
                      "K",
                      "G",
                      "O",
                      "L",
                      "M"
                    ]
                  },
                  "vatRate": {
                    "type": "string",
                    "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "minLength": 1,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  }
                },
                "required": [
                  "amount"
                ]
              }
            },
            "charges": {
              "description": "Optional surcharges applied to this line before invoice-level charges.",
              "minItems": 1,
              "maxItems": 100,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "amount": {
                    "type": "string",
                    "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "baseAmount": {
                    "type": "string",
                    "description": "Optional base amount used to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "percentage": {
                    "type": "string",
                    "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 6,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  },
                  "reason": {
                    "type": "string",
                    "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
                    "minLength": 1,
                    "maxLength": 250
                  },
                  "reasonCode": {
                    "type": "string",
                    "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
                    "minLength": 1,
                    "maxLength": 35,
                    "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
                  },
                  "vatCategory": {
                    "type": "string",
                    "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "enum": [
                      "S",
                      "Z",
                      "E",
                      "AE",
                      "K",
                      "G",
                      "O",
                      "L",
                      "M"
                    ]
                  },
                  "vatRate": {
                    "type": "string",
                    "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "minLength": 1,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  }
                },
                "required": [
                  "amount"
                ]
              }
            }
          },
          "required": [
            "description",
            "quantity",
            "unitCode",
            "unitPrice",
            "vatCategory",
            "vatRate"
          ]
        }
      }
    },
    "required": [
      "invoiceNumber",
      "issueDate",
      "seller",
      "buyer",
      "buyerReference",
      "sellerContact",
      "payment",
      "currency",
      "items"
    ]
  },
  "InputZugferdInvoiceDto": {
    "type": "object",
    "properties": {
      "invoiceNumber": {
        "type": "string",
        "description": "Unique invoice identifier assigned by the seller.",
        "minLength": 1,
        "maxLength": 50
      },
      "issueDate": {
        "type": "string",
        "description": "Invoice issue date in YYYY-MM-DD format.",
        "minLength": 1,
        "format": "date"
      },
      "seller": {
        "description": "The supplier legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "sellerTaxRegistrationId": {
        "type": "string",
        "description": "Seller tax registration identifier (BT-32), such as a German Steuernummer. Supply as text in this field, not in seller.vatId (BT-31). For generation, BT-32 alone does not satisfy BR-CO-26; this API does not accept BT-29 or BT-30 as generation inputs.",
        "minLength": 1,
        "maxLength": 256,
        "pattern": "\\S"
      },
      "buyer": {
        "description": "The customer legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "purchaseOrderReference": {
        "type": "string",
        "description": "Buyer purchase order reference (BT-13).",
        "minLength": 1,
        "maxLength": 256
      },
      "contractReference": {
        "type": "string",
        "description": "Contract reference (BT-12).",
        "minLength": 1,
        "maxLength": 256
      },
      "projectReference": {
        "type": "string",
        "description": "Project reference (BT-11). Not supported for credit notes because UBL CreditNote has no BT-11 element.",
        "minLength": 1,
        "maxLength": 256
      },
      "actualDeliveryDate": {
        "type": "string",
        "description": "Actual delivery or service date (BT-72), in YYYY-MM-DD format.",
        "format": "date"
      },
      "invoicingPeriod": {
        "description": "Optional invoicing period (BG-14).",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "startDate": {
                "type": "string",
                "description": "Start date of the invoicing period (BT-73), in YYYY-MM-DD format.",
                "format": "date"
              },
              "endDate": {
                "type": "string",
                "description": "End date of the invoicing period (BT-74), in YYYY-MM-DD format.",
                "format": "date"
              }
            },
            "required": [
              "startDate",
              "endDate"
            ]
          }
        ]
      },
      "sellerContact": {
        "description": "Seller contact details required by XRechnung.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the seller contact for invoice questions.",
                "minLength": 1,
                "maxLength": 200
              },
              "telephone": {
                "type": "string",
                "description": "Telephone number for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 50
              },
              "electronicMail": {
                "type": "string",
                "description": "Email address for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 254,
                "format": "email"
              }
            },
            "required": [
              "name",
              "telephone",
              "electronicMail"
            ]
          }
        ]
      },
      "payment": {
        "description": "Payment means and payee account details.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "meansCode": {
                "type": "string",
                "description": "UN/CEFACT payment means code.",
                "minLength": 1,
                "maxLength": 3,
                "pattern": "^[0-9]{1,3}$"
              },
              "payeeAccountIdentifier": {
                "type": "string",
                "description": "Payee bank account identifier for the selected payment means.",
                "minLength": 1,
                "maxLength": 34
              },
              "paymentTerms": {
                "type": "string",
                "description": "Optional human-readable payment terms.",
                "minLength": 1,
                "maxLength": 500
              }
            },
            "required": [
              "meansCode",
              "payeeAccountIdentifier"
            ]
          }
        ]
      },
      "currency": {
        "type": "string",
        "description": "ISO 4217 three-letter currency code.",
        "example": "EUR",
        "minLength": 3,
        "pattern": "^[A-Z]{3}$"
      },
      "allowances": {
        "description": "Invoice-level allowances (BG-20), each assigned to a VAT category and rate.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "amount": {
              "type": "string",
              "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "baseAmount": {
              "type": "string",
              "description": "Optional base amount used to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "percentage": {
              "type": "string",
              "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 6,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "reason": {
              "type": "string",
              "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
              "minLength": 1,
              "maxLength": 250
            },
            "reasonCode": {
              "type": "string",
              "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
            },
            "vatCategory": {
              "type": "string",
              "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            }
          },
          "required": [
            "amount"
          ]
        }
      },
      "charges": {
        "description": "Invoice-level charges (BG-21), each assigned to a VAT category and rate.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "amount": {
              "type": "string",
              "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "baseAmount": {
              "type": "string",
              "description": "Optional base amount used to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 16,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
            },
            "percentage": {
              "type": "string",
              "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
              "minLength": 1,
              "maxLength": 6,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "reason": {
              "type": "string",
              "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
              "minLength": 1,
              "maxLength": 250
            },
            "reasonCode": {
              "type": "string",
              "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
            },
            "vatCategory": {
              "type": "string",
              "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            }
          },
          "required": [
            "amount"
          ]
        }
      },
      "items": {
        "description": "One or more invoiced line items.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "description": {
              "type": "string",
              "description": "Human-readable description of the invoiced goods or services.",
              "minLength": 1,
              "maxLength": 1000
            },
            "quantity": {
              "type": "string",
              "description": "Positive quantity represented as a decimal string with up to 8 fractional digits.",
              "minLength": 1,
              "pattern": "^(?=.*[1-9])(?:0|[1-9]\\d*)(?:\\.\\d{1,8})?$"
            },
            "unitCode": {
              "type": "string",
              "description": "Uppercase unit-of-measure code.",
              "minLength": 1,
              "pattern": "^[A-Z0-9]{1,3}$"
            },
            "unitPrice": {
              "type": "string",
              "description": "Net unit price represented as a decimal string with up to 4 fractional digits.",
              "minLength": 1,
              "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,4})?$"
            },
            "vatCategory": {
              "type": "string",
              "description": "EN 16931 VAT category code for the line item.",
              "enum": [
                "S",
                "Z",
                "E",
                "AE",
                "K",
                "G",
                "O",
                "L",
                "M"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT rate from 0 to 100, represented as a decimal string with up to 2 fractional digits.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            },
            "taxExemptionReason": {
              "type": "string",
              "description": "VAT exemption or reverse-charge reason text (BT-120) for the line tax category.",
              "minLength": 1,
              "maxLength": 250
            },
            "taxExemptionReasonCode": {
              "type": "string",
              "description": "VAT exemption or reverse-charge reason code (BT-121), such as VATEX-EU-AE.",
              "minLength": 1,
              "maxLength": 35,
              "pattern": "^VATEX-[A-Z0-9]+(?:-[A-Z0-9]+)*$"
            },
            "allowances": {
              "description": "Optional discounts applied to this line before invoice-level allowances.",
              "minItems": 1,
              "maxItems": 100,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "amount": {
                    "type": "string",
                    "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "baseAmount": {
                    "type": "string",
                    "description": "Optional base amount used to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "percentage": {
                    "type": "string",
                    "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 6,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  },
                  "reason": {
                    "type": "string",
                    "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
                    "minLength": 1,
                    "maxLength": 250
                  },
                  "reasonCode": {
                    "type": "string",
                    "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
                    "minLength": 1,
                    "maxLength": 35,
                    "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
                  },
                  "vatCategory": {
                    "type": "string",
                    "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "enum": [
                      "S",
                      "Z",
                      "E",
                      "AE",
                      "K",
                      "G",
                      "O",
                      "L",
                      "M"
                    ]
                  },
                  "vatRate": {
                    "type": "string",
                    "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "minLength": 1,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  }
                },
                "required": [
                  "amount"
                ]
              }
            },
            "charges": {
              "description": "Optional surcharges applied to this line before invoice-level charges.",
              "minItems": 1,
              "maxItems": 100,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "amount": {
                    "type": "string",
                    "description": "Allowance or charge amount, represented as a non-negative decimal with up to 2 fractional digits.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "baseAmount": {
                    "type": "string",
                    "description": "Optional base amount used to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 16,
                    "pattern": "^(?:0|[1-9]\\d*)(?:\\.\\d{1,2})?$"
                  },
                  "percentage": {
                    "type": "string",
                    "description": "Optional percentage used with baseAmount to calculate the allowance or charge.",
                    "minLength": 1,
                    "maxLength": 6,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  },
                  "reason": {
                    "type": "string",
                    "description": "Human-readable allowance or charge reason (BT-97/BT-104 or BT-139/BT-144).",
                    "minLength": 1,
                    "maxLength": 250
                  },
                  "reasonCode": {
                    "type": "string",
                    "description": "Allowance or charge reason code from the applicable EN 16931 code list.",
                    "minLength": 1,
                    "maxLength": 35,
                    "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,34}$"
                  },
                  "vatCategory": {
                    "type": "string",
                    "description": "VAT category for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "enum": [
                      "S",
                      "Z",
                      "E",
                      "AE",
                      "K",
                      "G",
                      "O",
                      "L",
                      "M"
                    ]
                  },
                  "vatRate": {
                    "type": "string",
                    "description": "VAT rate for an invoice-level allowance or charge; inherited from the line when omitted on a line-level adjustment.",
                    "minLength": 1,
                    "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
                  }
                },
                "required": [
                  "amount"
                ]
              }
            }
          },
          "required": [
            "description",
            "quantity",
            "unitCode",
            "unitPrice",
            "vatCategory",
            "vatRate"
          ]
        }
      },
      "invoiceTypeCode": {
        "type": "string",
        "description": "Invoice (380, default), credit note (381), or replacement correction (384) for domestic German B2B. A correction cannot settle advances.",
        "default": "380",
        "enum": [
          "380",
          "381",
          "384"
        ]
      },
      "precedingInvoiceReference": {
        "type": "string",
        "description": "Preceding invoice number (BT-25). Required for a credit note or replacement correction; use the original invoice number for a correction.",
        "minLength": 1,
        "maxLength": 256
      },
      "buyerReference": {
        "type": "string",
        "description": "Optional buyer reference (BT-10). Include it if your recipient requires one.",
        "minLength": 1,
        "maxLength": 256
      },
      "receivedAdvance": {
        "description": "One previously invoiced and received advance on a domestic German B2B final invoice in EUR at one standard VAT rate.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "invoiceReference": {
                "type": "string",
                "description": "Identifier of the previously issued advance invoice.",
                "minLength": 1,
                "maxLength": 256,
                "pattern": "^(?![\\s\\S]*[\\u0000-\\u001F\\uFFFE\\uFFFF])\\S(?:.*\\S)?$"
              },
              "invoiceDate": {
                "type": "string",
                "description": "Issue date of the advance invoice.",
                "minLength": 1,
                "pattern": "^\\d{4}-\\d{2}-\\d{2}$",
                "format": "date"
              },
              "receivedDate": {
                "type": "string",
                "description": "Date the payment was received.",
                "minLength": 1,
                "pattern": "^\\d{4}-\\d{2}-\\d{2}$",
                "format": "date"
              },
              "netAmount": {
                "type": "string",
                "description": "Net advance received, as a decimal string in EUR.",
                "minLength": 1,
                "pattern": "^(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?$"
              },
              "vatAmount": {
                "type": "string",
                "description": "VAT on the advance, as a decimal string in EUR.",
                "minLength": 1,
                "pattern": "^(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?$"
              },
              "vatRate": {
                "type": "string",
                "description": "VAT percentage on the advance, as a decimal string.",
                "minLength": 1,
                "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
              }
            },
            "required": [
              "invoiceReference",
              "invoiceDate",
              "receivedDate",
              "netAmount",
              "vatAmount",
              "vatRate"
            ]
          }
        ]
      },
      "receivedAdvances": {
        "description": "Two to twenty distinct previously invoiced and received advances. Omit receivedAdvance and precedingInvoiceReference when using this list. All advances must match the invoice standard VAT rate.",
        "minItems": 2,
        "maxItems": 20,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "invoiceReference": {
              "type": "string",
              "description": "Identifier of the previously issued advance invoice.",
              "minLength": 1,
              "maxLength": 256,
              "pattern": "^(?![\\s\\S]*[\\u0000-\\u001F\\uFFFE\\uFFFF])\\S(?:.*\\S)?$"
            },
            "invoiceDate": {
              "type": "string",
              "description": "Issue date of the advance invoice.",
              "minLength": 1,
              "pattern": "^\\d{4}-\\d{2}-\\d{2}$",
              "format": "date"
            },
            "receivedDate": {
              "type": "string",
              "description": "Date the payment was received.",
              "minLength": 1,
              "pattern": "^\\d{4}-\\d{2}-\\d{2}$",
              "format": "date"
            },
            "netAmount": {
              "type": "string",
              "description": "Net advance received, as a decimal string in EUR.",
              "minLength": 1,
              "pattern": "^(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?$"
            },
            "vatAmount": {
              "type": "string",
              "description": "VAT on the advance, as a decimal string in EUR.",
              "minLength": 1,
              "pattern": "^(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?$"
            },
            "vatRate": {
              "type": "string",
              "description": "VAT percentage on the advance, as a decimal string.",
              "minLength": 1,
              "pattern": "^(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)$"
            }
          },
          "required": [
            "invoiceReference",
            "invoiceDate",
            "receivedDate",
            "netAmount",
            "vatAmount",
            "vatRate"
          ]
        }
      }
    },
    "required": [
      "invoiceNumber",
      "issueDate",
      "seller",
      "buyer",
      "sellerContact",
      "payment",
      "currency",
      "items"
    ]
  },
  "InputZugferdAdvanceInvoiceDto": {
    "type": "object",
    "properties": {
      "invoiceNumber": {
        "type": "string",
        "description": "Unique invoice identifier assigned by the seller.",
        "minLength": 1,
        "maxLength": 50
      },
      "issueDate": {
        "type": "string",
        "description": "Invoice issue date in YYYY-MM-DD format.",
        "minLength": 1,
        "format": "date"
      },
      "seller": {
        "description": "The supplier legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "sellerTaxRegistrationId": {
        "type": "string",
        "description": "Seller tax registration identifier (BT-32), such as a German Steuernummer. Supply as text in this field, not in seller.vatId (BT-31). For generation, BT-32 alone does not satisfy BR-CO-26; this API does not accept BT-29 or BT-30 as generation inputs.",
        "minLength": 1,
        "maxLength": 256,
        "pattern": "\\S"
      },
      "buyer": {
        "description": "The customer legal entity, its VAT ID when available, and postal address.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Legal or trading name of the invoice party.",
                "minLength": 1,
                "maxLength": 200
              },
              "vatId": {
                "type": "string",
                "description": "VAT identification number, when available.",
                "minLength": 2,
                "maxLength": 32
              },
              "electronicAddress": {
                "description": "Electronic address and scheme identifier of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "value": {
                        "type": "string",
                        "description": "Electronic address value for the party, such as an email address.",
                        "minLength": 1,
                        "maxLength": 256
                      },
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic address scheme identifier from the applicable code list.",
                        "minLength": 2,
                        "maxLength": 4,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      }
                    },
                    "required": [
                      "value",
                      "schemeId"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address of the invoice party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Street name and building number.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "additionalAddressLine": {
                        "type": "string",
                        "description": "Additional address information, when required.",
                        "minLength": 1,
                        "maxLength": 200
                      },
                      "city": {
                        "type": "string",
                        "description": "City or locality.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal or ZIP code.",
                        "minLength": 1,
                        "maxLength": 20
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "Two-letter ISO 3166-1 alpha-2 country code.",
                        "minLength": 2,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "city",
                      "postalCode",
                      "countryCode"
                    ]
                  }
                ]
              }
            },
            "required": [
              "name",
              "electronicAddress",
              "address"
            ]
          }
        ]
      },
      "sellerContact": {
        "description": "Seller contact details required by XRechnung.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the seller contact for invoice questions.",
                "minLength": 1,
                "maxLength": 200
              },
              "telephone": {
                "type": "string",
                "description": "Telephone number for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 50
              },
              "electronicMail": {
                "type": "string",
                "description": "Email address for the seller invoice contact.",
                "minLength": 1,
                "maxLength": 254,
                "format": "email"
              }
            },
            "required": [
              "name",
              "telephone",
              "electronicMail"
            ]
          }
        ]
      },
      "payment": {
        "description": "Payment means and payee account details.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "meansCode": {
                "type": "string",
                "description": "UN/CEFACT payment means code.",
                "minLength": 1,
                "maxLength": 3,
                "pattern": "^[0-9]{1,3}$"
              },
              "payeeAccountIdentifier": {
                "type": "string",
                "description": "Payee bank account identifier for the selected payment means.",
                "minLength": 1,
                "maxLength": 34
              },
              "paymentTerms": {
                "type": "string",
                "description": "Optional human-readable payment terms.",
                "minLength": 1,
                "maxLength": 500
              }
            },
            "required": [
              "meansCode",
              "payeeAccountIdentifier"
            ]
          }
        ]
      },
      "buyerReference": {
        "type": "string",
        "description": "Optional buyer reference (BT-10). Include it if your recipient requires one.",
        "minLength": 1,
        "maxLength": 256
      },
      "description": {
        "type": "string",
        "description": "Description identifying the goods or services covered by the advance.",
        "minLength": 1,
        "maxLength": 256,
        "pattern": "^(?![\\s\\S]*[\\u0000-\\u001F\\uFFFE\\uFFFF])\\S(?:.*\\S)?$"
      },
      "netAmount": {
        "type": "string",
        "description": "Net advance requested in EUR, as a positive decimal string with at most two decimal places.",
        "minLength": 1,
        "pattern": "^(?=.*[1-9])(?:0|[1-9]\\d{0,12})(?:\\.\\d{1,2})?(?![\\s\\S])"
      },
      "vatRate": {
        "type": "string",
        "description": "VAT percentage supplied by the integrator, as a positive decimal string.",
        "minLength": 1,
        "pattern": "^(?=.*[1-9])(?:100(?:\\.0{1,2})?|(?:0|[1-9]\\d?)(?:\\.\\d{1,2})?)(?![\\s\\S])"
      },
      "expectedServiceDate": {
        "type": "string",
        "description": "Expected supply date, recorded as an invoice note, not as actual delivery.",
        "minLength": 1,
        "format": "date"
      },
      "dueDate": {
        "type": "string",
        "description": "Advance payment due date. Must precede the expected supply date.",
        "minLength": 1,
        "format": "date"
      }
    },
    "required": [
      "invoiceNumber",
      "issueDate",
      "seller",
      "buyer",
      "sellerContact",
      "payment",
      "description",
      "netAmount",
      "vatRate",
      "expectedServiceDate",
      "dueDate"
    ]
  },
  "FacturXInputDto": {
    "type": "object",
    "properties": {
      "invoiceNumber": {
        "type": "string",
        "description": "Invoice identifier (BT-1).",
        "minLength": 1,
        "maxLength": 35,
        "pattern": "^[A-Za-z0-9._/-]+$"
      },
      "invoiceTypeCode": {
        "type": "string",
        "description": "Invoice (380, default) or credit note (381).",
        "default": "380",
        "enum": [
          "380",
          "381"
        ]
      },
      "issueDate": {
        "type": "string",
        "description": "Invoice issue date (YYYY-MM-DD).",
        "minLength": 1,
        "format": "date"
      },
      "currency": {
        "type": "string",
        "description": "ISO 4217 currency code.",
        "minLength": 1,
        "pattern": "^[A-Z]{3}$"
      },
      "buyerReference": {
        "type": "string",
        "description": "Buyer reference (BT-10), if applicable.",
        "maxLength": 130,
        "pattern": "\\S"
      },
      "precedingInvoiceReference": {
        "type": "string",
        "description": "Original invoice number for a credit note, if applicable.",
        "maxLength": 35,
        "pattern": "^[A-Za-z0-9._/-]+$"
      },
      "transactionCode": {
        "type": "string",
        "description": "French BAR processing category, such as B2B, B2BINT, B2C or OUTOFSCOPE. Not serialized in MINIMUM.",
        "enum": [
          "B2B",
          "B2BINT",
          "B2C",
          "B2CINT",
          "OUTOFSCOPE",
          "ARCHIVEONLY"
        ]
      },
      "operationCategory": {
        "type": "string",
        "description": "French billing framework for ordinary supplies of goods, services or both. Not serialized in MINIMUM.",
        "enum": [
          "B1",
          "S1",
          "M1"
        ]
      },
      "recoveryFeeNote": {
        "type": "string",
        "description": "Issuer-supplied recovery-fee note (PMT); required for the French EN 16931 rule set.",
        "maxLength": 500,
        "pattern": "\\S"
      },
      "latePaymentPenaltyNote": {
        "type": "string",
        "description": "Issuer-supplied late-payment penalty note (PMD); required for the French EN 16931 rule set.",
        "maxLength": 500,
        "pattern": "\\S"
      },
      "earlyPaymentDiscountNote": {
        "type": "string",
        "description": "Issuer-supplied early-payment discount note (AAB); required for the French EN 16931 rule set.",
        "maxLength": 500,
        "pattern": "\\S"
      },
      "seller": {
        "description": "Supplier details.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Registered name of the seller or buyer.",
                "minLength": 1,
                "maxLength": 140,
                "pattern": "\\S"
              },
              "address": {
                "description": "Postal address.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Postal address line (BT-35/BT-50).",
                        "minLength": 1,
                        "maxLength": 120,
                        "pattern": "\\S"
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal code (BT-38/BT-53).",
                        "minLength": 1,
                        "maxLength": 20,
                        "pattern": "\\S"
                      },
                      "city": {
                        "type": "string",
                        "description": "City name (BT-37/BT-52).",
                        "minLength": 1,
                        "maxLength": 80,
                        "pattern": "\\S"
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "ISO 3166-1 alpha-2 country code (BT-40/BT-55).",
                        "minLength": 1,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "postalCode",
                      "city",
                      "countryCode"
                    ]
                  }
                ]
              },
              "siren": {
                "type": "string",
                "description": "Nine-digit French national enterprise number, scheme 0002.",
                "pattern": "^[0-9]{9}$"
              },
              "siret": {
                "type": "string",
                "description": "Fourteen-digit French establishment number, scheme 0009.",
                "pattern": "^[0-9]{14}$"
              },
              "vatId": {
                "type": "string",
                "description": "VAT identifier; French identifiers use FR, two control characters, then the nine-digit SIREN.",
                "pattern": "^(FR[A-HJ-NP-Z0-9]{2}[0-9]{9}|(?!FR)[A-Z]{2}[A-Z0-9]{2,18})$"
              },
              "electronicAddress": {
                "type": "string",
                "description": "Electronic routing address without the scheme prefix, or an email address when the scheme is EM. Required for seller and buyer under the French EN 16931 rules. For domestic B2B, the buyer address starts with its SIREN.",
                "maxLength": 130,
                "pattern": "\\S"
              },
              "electronicAddressSchemeId": {
                "type": "string",
                "description": "Four-digit electronic address scheme identifier, or EM for email (for example, for a domestic B2C buyer). For domestic B2B, use 0225 for the buyer routing address, distinct from its SIREN legal identifier scheme 0002.",
                "pattern": "^(?:[0-9]{4}|EM)$"
              }
            },
            "required": [
              "name",
              "address"
            ]
          }
        ]
      },
      "buyer": {
        "description": "Buyer details.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Registered name of the seller or buyer.",
                "minLength": 1,
                "maxLength": 140,
                "pattern": "\\S"
              },
              "address": {
                "description": "Postal address.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "streetName": {
                        "type": "string",
                        "description": "Postal address line (BT-35/BT-50).",
                        "minLength": 1,
                        "maxLength": 120,
                        "pattern": "\\S"
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal code (BT-38/BT-53).",
                        "minLength": 1,
                        "maxLength": 20,
                        "pattern": "\\S"
                      },
                      "city": {
                        "type": "string",
                        "description": "City name (BT-37/BT-52).",
                        "minLength": 1,
                        "maxLength": 80,
                        "pattern": "\\S"
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "ISO 3166-1 alpha-2 country code (BT-40/BT-55).",
                        "minLength": 1,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "streetName",
                      "postalCode",
                      "city",
                      "countryCode"
                    ]
                  }
                ]
              },
              "siren": {
                "type": "string",
                "description": "Nine-digit French national enterprise number, scheme 0002.",
                "pattern": "^[0-9]{9}$"
              },
              "siret": {
                "type": "string",
                "description": "Fourteen-digit French establishment number, scheme 0009.",
                "pattern": "^[0-9]{14}$"
              },
              "vatId": {
                "type": "string",
                "description": "VAT identifier; French identifiers use FR, two control characters, then the nine-digit SIREN.",
                "pattern": "^(FR[A-HJ-NP-Z0-9]{2}[0-9]{9}|(?!FR)[A-Z]{2}[A-Z0-9]{2,18})$"
              },
              "electronicAddress": {
                "type": "string",
                "description": "Electronic routing address without the scheme prefix, or an email address when the scheme is EM. Required for seller and buyer under the French EN 16931 rules. For domestic B2B, the buyer address starts with its SIREN.",
                "maxLength": 130,
                "pattern": "\\S"
              },
              "electronicAddressSchemeId": {
                "type": "string",
                "description": "Four-digit electronic address scheme identifier, or EM for email (for example, for a domestic B2C buyer). For domestic B2B, use 0225 for the buyer routing address, distinct from its SIREN legal identifier scheme 0002.",
                "pattern": "^(?:[0-9]{4}|EM)$"
              }
            },
            "required": [
              "name",
              "address"
            ]
          }
        ]
      },
      "payment": {
        "description": "Payment instructions, omitted from MINIMUM CII.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "meansCode": {
                "type": "string",
                "description": "UNCL 4461 payment means code.",
                "minLength": 1,
                "pattern": "^[0-9]{1,3}$"
              },
              "payeeAccountIdentifier": {
                "type": "string",
                "description": "Payee IBAN for bank transfer.",
                "pattern": "^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$"
              },
              "paymentTerms": {
                "type": "string",
                "description": "Human-readable payment terms.",
                "maxLength": 500,
                "pattern": "\\S"
              },
              "dueDate": {
                "type": "string",
                "description": "Payment due date (YYYY-MM-DD).",
                "format": "date"
              }
            },
            "required": [
              "meansCode"
            ]
          }
        ]
      },
      "items": {
        "description": "Invoice lines used to derive totals. MINIMUM carries totals, not invoice lines.",
        "minItems": 1,
        "maxItems": 100,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "description": {
              "type": "string",
              "description": "Name of the good or service.",
              "minLength": 1,
              "maxLength": 200,
              "pattern": "\\S"
            },
            "quantity": {
              "type": "string",
              "description": "Positive billed quantity as a decimal string.",
              "minLength": 1,
              "pattern": "^(?!0(?:\\.0+)?$)(?:0|[1-9][0-9]{0,8})(?:\\.[0-9]{1,8})?$"
            },
            "unitCode": {
              "type": "string",
              "description": "UNECE unit code, for example C62 for one unit.",
              "minLength": 1,
              "pattern": "^[A-Z0-9]{2,3}$"
            },
            "unitPrice": {
              "type": "string",
              "description": "Net unit price as a decimal string, excluding VAT.",
              "minLength": 1,
              "pattern": "^(?:0|[1-9][0-9]{0,8})(?:\\.[0-9]{1,4})?$"
            },
            "vatCategory": {
              "type": "string",
              "description": "EN 16931 VAT category for the line.",
              "enum": [
                "S",
                "Z",
                "E",
                "G",
                "K",
                "AE",
                "O"
              ]
            },
            "vatRate": {
              "type": "string",
              "description": "VAT percentage as a decimal string.",
              "minLength": 1,
              "pattern": "^(?:(?:0|7|10|13|20)(?:\\.0{1,2})?|(?:0\\.9|2\\.1|5\\.5|8\\.5|9\\.2|9\\.6|19\\.6|20\\.6)0?|1\\.05|1\\.75)$"
            },
            "taxExemptionReason": {
              "type": "string",
              "description": "Reason for exemption or non-standard VAT treatment when required.",
              "maxLength": 300,
              "pattern": "\\S"
            }
          },
          "required": [
            "description",
            "quantity",
            "unitCode",
            "unitPrice",
            "vatCategory",
            "vatRate"
          ]
        }
      }
    },
    "required": [
      "invoiceNumber",
      "issueDate",
      "currency",
      "seller",
      "buyer",
      "items"
    ]
  },
  "PeppolInputDto": {
    "type": "object",
    "properties": {
      "invoiceNumber": {
        "type": "string",
        "description": "Invoice or credit note number.",
        "minLength": 1,
        "maxLength": 100
      },
      "invoiceTypeCode": {
        "type": "string",
        "description": "380 for an invoice; 381 for a credit note.",
        "enum": [
          "380",
          "381"
        ]
      },
      "issueDate": {
        "type": "string",
        "description": "Document issue date (YYYY-MM-DD).",
        "minLength": 1,
        "format": "date"
      },
      "dueDate": {
        "type": "string",
        "description": "Payment due date (YYYY-MM-DD), supported for invoices (380) only.",
        "minLength": 1,
        "format": "date"
      },
      "currency": {
        "type": "string",
        "description": "ISO 4217 currency code.",
        "minLength": 1,
        "pattern": "^[A-Z]{3}$"
      },
      "buyerReference": {
        "type": "string",
        "description": "Buyer reference. Provide this or a purchase order reference.",
        "minLength": 1,
        "maxLength": 100
      },
      "purchaseOrderReference": {
        "type": "string",
        "description": "Purchase order reference. Provide this or a buyer reference.",
        "minLength": 1,
        "maxLength": 100
      },
      "precedingInvoiceReference": {
        "type": "string",
        "description": "Number of the preceding invoice, if applicable.",
        "minLength": 1,
        "maxLength": 100
      },
      "seller": {
        "description": "Seller party.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Registered party name.",
                "minLength": 1,
                "maxLength": 250
              },
              "endpoint": {
                "description": "Electronic address of this party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic Address Scheme, e.g. 0208 (KBO/BCE) or 9925 (Belgian VAT).",
                        "minLength": 1,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      },
                      "id": {
                        "type": "string",
                        "description": "Electronic address without the scheme prefix: 10 digits for 0208 or BE plus 10 digits for 9925.",
                        "minLength": 1,
                        "maxLength": 250
                      }
                    },
                    "required": [
                      "schemeId",
                      "id"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "street": {
                        "type": "string",
                        "description": "Street address.",
                        "minLength": 1,
                        "maxLength": 250
                      },
                      "city": {
                        "type": "string",
                        "description": "City.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal code.",
                        "minLength": 1,
                        "maxLength": 30
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "ISO 3166-1 alpha-2 country code.",
                        "minLength": 1,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "countryCode"
                    ]
                  }
                ]
              },
              "enterpriseNumber": {
                "type": "string",
                "description": "Belgian KBO/BCE legal registration identifier (0208).",
                "minLength": 1,
                "pattern": "^[01][0-9]{9}$"
              },
              "vatId": {
                "type": "string",
                "description": "VAT identifier, including the country prefix. Independent of the electronic address.",
                "minLength": 1,
                "maxLength": 50,
                "pattern": "^[A-Z]{2}[A-Z0-9]+$"
              }
            },
            "required": [
              "name",
              "endpoint",
              "address"
            ]
          }
        ]
      },
      "buyer": {
        "description": "Buyer party.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "name": {
                "type": "string",
                "description": "Registered party name.",
                "minLength": 1,
                "maxLength": 250
              },
              "endpoint": {
                "description": "Electronic address of this party.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "schemeId": {
                        "type": "string",
                        "description": "Electronic Address Scheme, e.g. 0208 (KBO/BCE) or 9925 (Belgian VAT).",
                        "minLength": 1,
                        "pattern": "^[A-Z0-9]{2,4}$"
                      },
                      "id": {
                        "type": "string",
                        "description": "Electronic address without the scheme prefix: 10 digits for 0208 or BE plus 10 digits for 9925.",
                        "minLength": 1,
                        "maxLength": 250
                      }
                    },
                    "required": [
                      "schemeId",
                      "id"
                    ]
                  }
                ]
              },
              "address": {
                "description": "Postal address.",
                "allOf": [
                  {
                    "type": "object",
                    "properties": {
                      "street": {
                        "type": "string",
                        "description": "Street address.",
                        "minLength": 1,
                        "maxLength": 250
                      },
                      "city": {
                        "type": "string",
                        "description": "City.",
                        "minLength": 1,
                        "maxLength": 100
                      },
                      "postalCode": {
                        "type": "string",
                        "description": "Postal code.",
                        "minLength": 1,
                        "maxLength": 30
                      },
                      "countryCode": {
                        "type": "string",
                        "description": "ISO 3166-1 alpha-2 country code.",
                        "minLength": 1,
                        "pattern": "^[A-Z]{2}$"
                      }
                    },
                    "required": [
                      "countryCode"
                    ]
                  }
                ]
              },
              "enterpriseNumber": {
                "type": "string",
                "description": "Belgian KBO/BCE legal registration identifier (0208).",
                "minLength": 1,
                "pattern": "^[01][0-9]{9}$"
              },
              "vatId": {
                "type": "string",
                "description": "VAT identifier, including the country prefix. Independent of the electronic address.",
                "minLength": 1,
                "maxLength": 50,
                "pattern": "^[A-Z]{2}[A-Z0-9]+$"
              }
            },
            "required": [
              "name",
              "endpoint",
              "address"
            ]
          }
        ]
      },
      "payment": {
        "description": "Payment instructions, if applicable.",
        "allOf": [
          {
            "type": "object",
            "properties": {
              "meansCode": {
                "type": "string",
                "description": "UNCL4461 payment means code.",
                "minLength": 1,
                "pattern": "^[0-9A-Z]{1,3}$"
              },
              "accountId": {
                "type": "string",
                "description": "Payee financial account identifier for payment by transfer.",
                "minLength": 1,
                "maxLength": 100
              },
              "reference": {
                "type": "string",
                "description": "Payment remittance reference.",
                "minLength": 1,
                "maxLength": 140
              }
            },
            "required": [
              "meansCode"
            ]
          }
        ]
      },
      "items": {
        "description": "Invoiced or credited items.",
        "minItems": 1,
        "maxItems": 200,
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Item name.",
              "minLength": 1,
              "maxLength": 250
            },
            "quantity": {
              "type": "string",
              "description": "Positive invoiced or credited quantity, with up to six decimal places.",
              "minLength": 1,
              "pattern": "^(?!0+(?:\\.0+)?$)[0-9]{1,9}(?:\\.[0-9]{1,6})?$"
            },
            "unitCode": {
              "type": "string",
              "description": "UNECE unit code, e.g. C62 for one unit.",
              "minLength": 1,
              "pattern": "^[A-Z0-9]{2,3}$"
            },
            "unitPrice": {
              "type": "string",
              "description": "Net unit price as a decimal string, with up to six decimal places.",
              "minLength": 1,
              "pattern": "^[0-9]{1,9}(?:\\.[0-9]{1,6})?$"
            },
            "vatCategory": {
              "type": "string",
              "description": "EN 16931 VAT category code.",
              "minLength": 1,
              "pattern": "^[A-Z]{1,2}$"
            },
            "vatRate": {
              "type": "string",
              "description": "VAT percentage as a decimal string. Omit when no VAT rate applies.",
              "minLength": 1,
              "pattern": "^[0-9]{1,3}(?:\\.[0-9]{1,2})?$"
            },
            "vatExemptionReason": {
              "type": "string",
              "description": "VAT exemption reason text, where applicable.",
              "minLength": 1,
              "maxLength": 250
            }
          },
          "required": [
            "name",
            "quantity",
            "unitCode",
            "unitPrice",
            "vatCategory"
          ]
        }
      }
    },
    "required": [
      "invoiceNumber",
      "invoiceTypeCode",
      "issueDate",
      "currency",
      "seller",
      "buyer",
      "items"
    ]
  }
} as const;
