// One saved delivery address, as GET /member/addresses returns it
export interface MemberAddress {
  _id: string;
  postalCode: string; // exactly 5 digits
  address: string;
  addressDetail?: string;
  isDefault: boolean; // the backend keeps exactly one default
}

// POST /member/addresses
export interface NewAddressInput {
  postalCode: string;
  address: string;
  addressDetail?: string;
}

// PATCH /member/addresses/:id sends only the changed fields
export type AddressChanges = Partial<NewAddressInput>;

// What the address form edits; addressDetail is "" when empty
export type AddressFormValues = {
  postalCode: string;
  address: string;
  addressDetail: string;
};
