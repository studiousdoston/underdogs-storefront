import { useEffect, useState } from "react";
import Typography from "@mui/joy/Typography";
import { useAppDispatch, useAppSelector } from "@/hooks";
import {
  addAddress,
  fetchAddresses,
  updateAddress,
} from "@/features/address/addressSlice";
import type { AddressFormValues, MemberAddress } from "@/lib/types/address";
import { getAddressChanges, toNewAddressInput } from "@/lib/utils/address";
import { Messages } from "@/lib/config";
import { AddressSummary } from "./AddressSummary";
import { AddressList } from "./AddressList";
import { AddressForm } from "./AddressForm";
import styles from "./DeliveryAddress.module.css";

type View = "summary" | "list" | "form";

export function DeliveryAddress() {
  const dispatch = useAppDispatch();
  const { addresses, status, selectedAddressId } = useAppSelector(
    (state) => state.address,
  );
  const [view, setView] = useState<View>("summary");
  const [editing, setEditing] = useState<MemberAddress | null>(null);

  useEffect(() => {
    dispatch(fetchAddresses());
  }, [dispatch]);

  function openForm(address: MemberAddress | null) {
    setEditing(address);
    setView("form");
  }

  //* Save handlers return the error to show in the form, or null on success
  async function saveNew(values: AddressFormValues) {
    const result = await dispatch(addAddress(toNewAddressInput(values)));
    if (addAddress.rejected.match(result)) {
      return result.payload ?? Messages.error1;
    }
    setView("summary"); // the new address is now selected
    return null;
  }

  async function saveChanges(saved: MemberAddress, values: AddressFormValues) {
    const changes = getAddressChanges(saved, values);
    if (Object.keys(changes).length > 0) {
      const result = await dispatch(
        updateAddress({ addressId: saved._id, changes }),
      );
      if (updateAddress.rejected.match(result)) {
        return result.payload ?? Messages.error1;
      }
    }
    setView("list");
    return null;
  }

  function renderContent() {
    if (addresses.length === 0) {
      if (status === "failed") {
        return (
          <Typography level="body-sm" sx={{ color: "#d32f2f" }}>
            Could not load your addresses. Please refresh the page.
          </Typography>
        );
      }
      if (status !== "succeeded") {
        return <Typography level="body-sm">Loading addresses...</Typography>;
      }
      // No saved address yet: the form right away, with nothing to cancel to
      return (
        <AddressForm title="Add your delivery address" onSubmit={saveNew} />
      );
    }

    if (view === "form") {
      return (
        <AddressForm
          key={editing?._id ?? "new"}
          title={editing ? "Edit address" : "Add a new address"}
          address={editing ?? undefined}
          onSubmit={(values) =>
            editing ? saveChanges(editing, values) : saveNew(values)
          }
          onCancel={() => setView("list")}
        />
      );
    }

    if (view === "list") {
      return (
        <AddressList
          addresses={addresses}
          selectedId={selectedAddressId}
          onEdit={openForm}
          onAdd={() => openForm(null)}
          onDone={() => setView("summary")}
        />
      );
    }

    const selected =
      addresses.find((a) => a._id === selectedAddressId) ?? addresses[0];
    return (
      <AddressSummary address={selected} onChange={() => setView("list")} />
    );
  }

  return (
    <section className={styles.box}>
      <Typography level="title-lg" className={styles.heading}>
        Delivery address
      </Typography>
      {renderContent()}
    </section>
  );
}
