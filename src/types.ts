export type Language = "en" | "ar";

export interface EvaluationResult {
  verdictEn: string;
  verdictAr: string;
  reasonEn: string;
  reasonAr: string;
  alternativeEn: string;
  alternativeAr: string;
  adviceEn: string;
  adviceAr: string;
  violationType: "advertising_lying" | "deepfake_likeness" | "none" | "other";
}

export interface Pledge {
  titleEn: string;
  titleAr: string;
  textEn: string;
  textAr: string;
}

export interface CharterResult {
  titleEn: string;
  titleAr: string;
  introEn: string;
  introAr: string;
  pledges: Pledge[];
  outroEn: string;
  outroAr: string;
}
