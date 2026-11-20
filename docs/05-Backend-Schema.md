# 5. Backend Schema
**Peasiah Solutions Website**

## Version one decision
No persistent database or user accounts.

## Data handled transiently

### Visibility enquiry
- Name
- Business name
- Contact details (email and/or phone/WhatsApp)
- Need type
- Budget band (including below ₦120,000 option)
- Goal note
- Source / UTM data

### Power enquiry
- Name
- Contact details
- Location
- Intended use
- Products of interest
- Priorities
- Budget band (if collected)
- Additional notes
- Source / UTM data

## Storage & flow
Form submission → validated → notification sent to info@peasiahsolutions.com.ng → user sees success message.

Data may also be logged in a simple spreadsheet or lightweight CRM for follow-up tracking.

## Authorization
Public read for all pages. Form write is anonymous (contact details supplied by user).

## Retention and deletion
Enquiry data retained only as long as needed to respond and for basic record-keeping. Privacy notice must state this clearly.

## Future consideration
A simple Enquiry table can be added later if volume justifies it. No schema is required for version one.
