// The lines of an address: a saved one, or the copy saved on an order
export interface AddressLines {
  country?: string; // "KR", "JP", ...; missing on older orders, which means KR
  postalCode?: string; // exactly 5 digits for KR, optional elsewhere
  address: string;
  addressDetail?: string;
  city?: string; // always there outside KR
  region?: string;
}

// One saved delivery address, as GET /member/addresses returns it
export interface MemberAddress extends AddressLines {
  _id: string;
  country: string; // the backend always fills it in
  isDefault: boolean; // the backend keeps exactly one default
}

// POST /member/addresses
export interface NewAddressInput extends AddressLines {
  country: string;
}

// PATCH /member/addresses/:id sends only the changed fields; "" removes one
export type AddressChanges = Partial<NewAddressInput>;

// What the address form edits; an empty field is ""
export type AddressFormValues = Required<NewAddressInput>;

// What the Korean address search fills in
export type FoundAddress = Pick<AddressFormValues, "postalCode" | "address">;
