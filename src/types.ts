export type AttendanceHonesty =
  | "yes"
  | "depends-food"
  | "depends-crush"
  | "no-just-score";

export type PartyRole =
  | "vibe-setter"
  | "silent-statue"
  | "corner-philosopher"
  | "food-hunter"
  | "late-entrant"
  | "wifi-user";

export type EnergyLevel =
  | "0"
  | "30"
  | "60"
  | "100"
  | "200";

export type BillBehavior =
  | "pay"
  | "accountant"
  | "bathroom"
  | "fake-text"
  | "vanish";

export type LoyaltyLevel =
  | "instant"
  | "two-hours"
  | "next-day"
  | "only-need";

export type DramaLevel = "0" | "20" | "50" | "80" | "110";

export type Motivation =
  | "food"
  | "vibes"
  | "gossip"
  | "photos"
  | "judge"
  | "peace";

export type BrokeLevel = "0" | "5" | "10";

export type FryHeist =
  | "yes"
  | "of-course"
  | "sneaky"
  | "whole-meals";

export interface PartyFormData {
  name: string;
  attendanceHonesty: AttendanceHonesty;
  partyRole: PartyRole;
  energyLevel: EnergyLevel;
  billBehavior: BillBehavior;
  loyaltyLevel: LoyaltyLevel;
  dramaLevel: DramaLevel;
  motivations: Motivation[];
  brokeLevel: BrokeLevel;
  fryHeist: FryHeist;
}
