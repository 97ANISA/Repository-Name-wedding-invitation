import { wedding } from "@/data/wedding";
import { themes } from "./themes";

export function useTheme() {
  return themes[wedding.theme];
}