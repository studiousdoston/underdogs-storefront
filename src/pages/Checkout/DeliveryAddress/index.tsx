import { useEffect, useState } from "react";
import Typography from "@mui/joy/Typography";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { AddressForm } from "@/components/AddressForm";
import { fetchAddresses } from "@/features/address/addressSlice";
import { useAddressActions } from "@/features/address/useAddressActions";
import type { AddressFormValues, MemberAddress } from "@/lib/types/address";
import { AddressSummary } from "./AddressSummary";
import { AddressList } from "./AddressList";
import styles from "./DeliveryAddress.module.css";

type View = "summary" | "list" | "form";

export function DeliveryAddress() {
  const dispatch = useAppDispatch();
  const { addresses, status, selectedAddressId } = useAppSelector(
    (state) => state.address,
  );
  const { saveNew, saveChanges } = useAddressActions();
  const [view, setView] = useState<View>("summary");
  const [editing, setEditing] = useState<MemberAddress | null>(null);

  useEffect(() => {
    dispatch(fetchAddresses());
  }, [dispatch]);

  function openForm(address: MemberAddress | null) {
    setEditing(address);
    setView("form");
  }

  // Both return the error to show in the form, or null on success
  async function handleSaveNew(values: AddressFormValues) {
    const error = await saveNew(values);
    if (!error) setView("summary"); // the new address is now selected
    return error;
  }

  async function handleSaveChanges(
    saved: MemberAddress,
    values: AddressFormValues,
  ) {
    const error = await saveChanges(saved, values);
    if (!error) setView("list");
    return error;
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
        <AddressForm
          title="Add your delivery address"
          onSubmit={handleSaveNew}
        />
      );
    }

    if (view === "form") {
      return (
        <AddressForm
          key={editing?._id ?? "new"}
          title={editing ? "Edit address" : "Add a new address"}
          address={editing ?? undefined}
          onSubmit={(values) =>
            editing
              ? handleSaveChanges(editing, values)
              : handleSaveNew(values)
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
      <Typography level="title-lg" sx={{ mb: 2 }}>
        Delivery address
      </Typography>
      {renderContent()}
    </section>
  );
}
