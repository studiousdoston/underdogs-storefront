import Typography from "@mui/joy/Typography";
import Chip from "@mui/joy/Chip";
import type { AddressLines } from "@/lib/types/address";
import { formatCityAndRegion } from "@/lib/utils/address";
import { getCountryName } from "@/lib/utils/country";
import { READABLE_FONT } from "@/theme";

type AddressTextProps = {
  // A saved address, or the copy saved on an order (no default flag)
  address: AddressLines & { isDefault?: boolean };
};

// The address lines in a readable font, with a "Default" tag on the default one
export function AddressText({ address }: AddressTextProps) {
  // Block spans, because this sits inside the radio's <label> (no div or p)
  // overflowWrap: long words or numbers still wrap on narrow phones
  const text = {
    display: "block",
    fontFamily: READABLE_FONT,
    overflowWrap: "anywhere",
  } as const;
  const cityAndRegion = formatCityAndRegion(address);

  return (
    <span>
      <Typography component="span" level="body-md" sx={text}>
        {address.address}
        {address.isDefault && (
          <Chip size="sm" variant="soft" sx={{ ml: 1 }}>
            Default
          </Chip>
        )}
      </Typography>
      {address.addressDetail && (
        <Typography component="span" level="body-sm" sx={text}>
          {address.addressDetail}
        </Typography>
      )}
      {cityAndRegion && (
        <Typography component="span" level="body-sm" sx={text}>
          {cityAndRegion}
        </Typography>
      )}
      {address.postalCode && (
        <Typography
          component="span"
          level="body-sm"
          sx={{ ...text, color: "#666" }}
        >
          {address.postalCode}
        </Typography>
      )}
      <Typography
        component="span"
        level="body-sm"
        sx={{ ...text, color: "#666" }}
      >
        {getCountryName(address.country)}
      </Typography>
    </span>
  );
}
