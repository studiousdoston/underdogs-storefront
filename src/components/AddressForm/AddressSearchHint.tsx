import Typography from "@mui/joy/Typography";
import { READABLE_FONT } from "@/theme";

// Kakao's search is in Korean only, so it says how to use or skip it
export function AddressSearchHint() {
  return (
    <Typography level="body-sm" sx={{ fontFamily: READABLE_FONT }}>
      Search in Korean, for example 판교역로 166. Or close this and type your
      address.
    </Typography>
  );
}
