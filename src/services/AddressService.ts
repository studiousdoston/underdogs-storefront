import axios from "axios";
import type {
  AddressChanges,
  MemberAddress,
  NewAddressInput,
} from "@/lib/types/address";

const serverApi = import.meta.env.VITE_SERVER_API as string;

// Every address route answers with the member's updated list as { data }
class AddressService {
  private readonly path: string;

  constructor() {
    this.path = `${serverApi}/member/addresses`;
  }

  //! ------- getAddresses -------
  public async getAddresses(): Promise<MemberAddress[]> {
    try {
      const result = await axios.get(this.path, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getAddresses:", err);
      throw err;
    }
  }

  //! ------- addAddress -------
  public async addAddress(input: NewAddressInput): Promise<MemberAddress[]> {
    try {
      const result = await axios.post(this.path, input, {
        withCredentials: true,
      });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, addAddress:", err);
      throw err;
    }
  }

  //! ------- updateAddress -------
  public async updateAddress(
    addressId: string,
    changes: AddressChanges,
  ): Promise<MemberAddress[]> {
    try {
      const url = `${this.path}/${addressId}`;
      const result = await axios.patch(url, changes, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, updateAddress:", err);
      throw err;
    }
  }

  //! ------- setDefaultAddress -------
  public async setDefaultAddress(addressId: string): Promise<MemberAddress[]> {
    try {
      const url = `${this.path}/${addressId}/default`;
      const result = await axios.patch(url, {}, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, setDefaultAddress:", err);
      throw err;
    }
  }

  //! ------- deleteAddress -------
  public async deleteAddress(addressId: string): Promise<MemberAddress[]> {
    try {
      const url = `${this.path}/${addressId}`;
      const result = await axios.delete(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, deleteAddress:", err);
      throw err;
    }
  }
}

export default AddressService;
