import axios from "axios";
import type { ShippingSettings } from "@/lib/types/setting";

const serverApi = import.meta.env.VITE_SERVER_API as string;

class SettingService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  //! ------- getShipping -------
  public async getShipping(): Promise<ShippingSettings> {
    try {
      const url = `${this.path}/settings/shipping`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getShipping:", err);
      throw err;
    }
  }

  //! ------- getCountries -------
  // Country codes we ship to, e.g. ["KR", "JP"]
  public async getCountries(): Promise<string[]> {
    try {
      const url = `${this.path}/settings/countries`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getCountries:", err);
      throw err;
    }
  }
}

export default SettingService;
