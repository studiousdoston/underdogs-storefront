import { useEffect } from "react";
import Typography from "@mui/joy/Typography";
import { fetchAddresses } from "@/features/address/addressSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { MAX_ADDRESSES } from "@/lib/utils/address";
import { MyPageSection } from "../MyPageSection";
import { AddressesError } from "./AddressesError";
import { SavedAddresses } from "./SavedAddresses";

export function Addresses() {
  const dispatch = useAppDispatch();
  const { addresses, status } = useAppSelector((state) => state.address);

  useEffect(() => {
    dispatch(fetchAddresses());
  }, [dispatch]);

  if (status === "failed") {
    return (
      <MyPageSection title="Addresses">
        <AddressesError onRetry={() => dispatch(fetchAddresses())} />
      </MyPageSection>
    );
  }

  // Also hides an older list, so nobody edits it before the new one arrives
  if (status !== "succeeded") {
    return (
      <MyPageSection title="Addresses">
        <Typography level="body-md">Loading...</Typography>
      </MyPageSection>
    );
  }

  return (
    <MyPageSection
      title="Addresses"
      note={`${addresses.length} of ${MAX_ADDRESSES} saved`}
    >
      <SavedAddresses addresses={addresses} />
    </MyPageSection>
  );
}
