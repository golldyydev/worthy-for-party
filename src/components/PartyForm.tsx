import { FormEvent, useState } from "react";
import type { PartyFormData } from "../types";

interface PartyFormProps {
  onSubmit: (data: PartyFormData) => void;
  isSubmitting?: boolean;
}

type PartyFormState = {
  name: string;
  attendanceHonesty: "" | PartyFormData["attendanceHonesty"];
  partyRole: "" | PartyFormData["partyRole"];
  energyLevel: "" | PartyFormData["energyLevel"];
  billBehavior: "" | PartyFormData["billBehavior"];
  loyaltyLevel: "" | PartyFormData["loyaltyLevel"];
  dramaLevel: "" | PartyFormData["dramaLevel"];
  motivations: PartyFormData["motivations"];
  brokeLevel: "" | PartyFormData["brokeLevel"];
  fryHeist: "" | PartyFormData["fryHeist"];
};

const defaultData: PartyFormState = {
  name: "",
  attendanceHonesty: "",
  partyRole: "",
  energyLevel: "",
  billBehavior: "",
  loyaltyLevel: "",
  dramaLevel: "",
  motivations: [],
  brokeLevel: "",
  fryHeist: ""
};

const motivationOptions = [
  { value: "food", label: "Food" },
  { value: "vibes", label: "Vibes" },
  { value: "gossip", label: "Gossip" },
  { value: "photos", label: "Photos for story" },
  { value: "judge", label: "To judge others" },
  { value: "peace", label: "Peace of mind (wrong party bro)" }
] as const;

function isComplete(data: PartyFormState): data is PartyFormData {
  return (
    data.name.trim().length > 0 &&
    data.attendanceHonesty !== "" &&
    data.partyRole !== "" &&
    data.energyLevel !== "" &&
    data.billBehavior !== "" &&
    data.loyaltyLevel !== "" &&
    data.dramaLevel !== "" &&
    data.brokeLevel !== "" &&
    data.fryHeist !== ""
  );
}

export function PartyForm({ onSubmit, isSubmitting = false }: PartyFormProps) {
  const [form, setForm] = useState<PartyFormState>(defaultData);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isComplete(form)) {
      return;
    }
    onSubmit(form);
  };

  const toggleMotivation = (
    value: (typeof motivationOptions)[number]["value"]
  ) => {
    setForm((prev) => {
      const exists = prev.motivations.includes(value);
      const motivations = exists
        ? prev.motivations.filter((item) => item !== value)
        : [...prev.motivations, value];
      return {
        ...prev,
        motivations
      };
    });
  };

  return (
    <form className="grid" onSubmit={handleSubmit}>
      <div className="header">
        <span className="badge">🎉</span>
        <div>
          <h1 className="title">Worthy-o-meter</h1>
        </div>
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            className="input"
            placeholder="e.g., John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="attendanceHonesty">Your attendance honesty</label>
          <select
            id="attendanceHonesty"
            name="attendanceHonesty"
            className="select"
            value={form.attendanceHonesty}
            onChange={(e) =>
              setForm({
                ...form,
                attendanceHonesty: e.target.value as PartyFormData["attendanceHonesty"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="yes">Yes</option>
            <option value="depends-food">Depends if food is good</option>
            <option value="depends-crush">Depends if my crush is coming</option>
            <option value="no-just-score">No but I want to see my score</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="partyRole">Your true party role</label>
          <select
            id="partyRole"
            name="partyRole"
            className="select"
            value={form.partyRole}
            onChange={(e) =>
              setForm({
                ...form,
                partyRole: e.target.value as PartyFormData["partyRole"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="vibe-setter">Vibe setter</option>
            <option value="silent-statue">Silent statue</option>
            <option value="corner-philosopher">Corner-sitter philosopher</option>
            <option value="food-hunter">Food hunter</option>
            <option value="late-entrant">“10 mins” but comes after 2 hrs</option>
            <option value="wifi-user">Free WiFi user</option>
          </select>
        </div>
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="energyLevel">Your energy level at parties</label>
          <select
            id="energyLevel"
            name="energyLevel"
            className="select"
            value={form.energyLevel}
            onChange={(e) =>
              setForm({
                ...form,
                energyLevel: e.target.value as PartyFormData["energyLevel"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="0">0% – I’m furniture</option>
            <option value="30">30% – I nod to songs</option>
            <option value="60">60% – I talk a lot</option>
            <option value="100">100% – Main hi DJ hu</option>
            <option value="200">200% – Don’t invite me, I’m dangerous</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="billBehavior">When the bill arrives, you…</label>
          <select
            id="billBehavior"
            name="billBehavior"
            className="select"
            value={form.billBehavior}
            onChange={(e) =>
              setForm({
                ...form,
                billBehavior: e.target.value as PartyFormData["billBehavior"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="pay">Pay normally</option>
            <option value="accountant">Become Chartered Accountant</option>
            <option value="bathroom">Go to washroom</option>
            <option value="fake-text">Pretend to check serious messages</option>
            <option value="vanish">Vanish from the group</option>
          </select>
        </div>
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="loyaltyLevel">Pick your loyalty level</label>
          <select
            id="loyaltyLevel"
            name="loyaltyLevel"
            className="select"
            value={form.loyaltyLevel}
            onChange={(e) =>
              setForm({
                ...form,
                loyaltyLevel: e.target.value as PartyFormData["loyaltyLevel"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="instant">Reply instantly</option>
            <option value="two-hours">After 2 hrs</option>
            <option value="next-day">Next day</option>
            <option value="only-need">Only when I need something</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="dramaLevel">Drama per week</label>
          <select
            id="dramaLevel"
            name="dramaLevel"
            className="select"
            value={form.dramaLevel}
            onChange={(e) =>
              setForm({
                ...form,
                dramaLevel: e.target.value as PartyFormData["dramaLevel"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="0">0%</option>
            <option value="20">20%</option>
            <option value="50">50%</option>
            <option value="80">80%</option>
            <option value="110">110% (certified content creator)</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label>Are you coming for… (multiple allowed)</label>
        <div className="checkbox-grid">
          {motivationOptions.map((option) => {
            const checked = form.motivations.includes(option.value);
            return (
              <label
                key={option.value}
                className={`checkbox-pill ${checked ? "checked" : ""}`}
              >
                <input
                  type="checkbox"
                  name="motivations"
                  value={option.value}
                  checked={checked}
                  onChange={() => toggleMotivation(option.value)}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="brokeLevel">How broke are you this month?</label>
          <select
            id="brokeLevel"
            name="brokeLevel"
            className="select"
            value={form.brokeLevel}
            onChange={(e) =>
              setForm({
                ...form,
                brokeLevel: e.target.value as PartyFormData["brokeLevel"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="0">0/10 – Rich</option>
            <option value="5">5/10 – Surviving</option>
            <option value="10">10/10 – Credit card declined twice today</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="fryHeist">
            Do you steal fries from friends’ plates?
          </label>
          <select
            id="fryHeist"
            name="fryHeist"
            className="select"
            value={form.fryHeist}
            onChange={(e) =>
              setForm({
                ...form,
                fryHeist: e.target.value as PartyFormData["fryHeist"]
              })
            }
            required
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="yes">Yes</option>
            <option value="of-course">Of course</option>
            <option value="sneaky">Only when they don’t see</option>
            <option value="whole-meals">Fries? I steal whole meals</option>
          </select>
        </div>
      </div>

      <div className="actions">
        <button
          type="submit"
          className="button"
          disabled={isSubmitting || !isComplete(form)}
        >
          {isSubmitting ? "Scanning party vibes..." : "Check my worthiness"}
        </button>
       
      </div>
    </form>
  );
}
