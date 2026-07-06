import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Trophy } from "lucide-react";

const DEPARTMENTS = ["Sales", "Marketing", "Spec", "Product"];

export default function StartScreen({ onStart }) {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [team, setTeam] = useState("");
  const [location, setLocation] = useState("");

  const canStart =
    name.trim().length > 0 &&
    designation.trim().length > 0 &&
    DEPARTMENTS.includes(team) &&
    location.trim().length > 0;

  return (
    <div
      data-testid="start-screen"
      className="w-full bg-white/80 backdrop-blur-md border border-gray-100 rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(107,44,95,0.10)]"
    >
      <div className="flex items-center gap-2 mb-4 text-[#6B2C5F]">
        <Sparkles className="w-5 h-5" />
        <span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em]">
          Internal Game Show
        </span>
      </div>

      <h1
        data-testid="app-title"
        className="text-4xl sm:text-5xl lg:text-6xl font-black leading-none tracking-tight text-[#1A151A]"
      >
        The Great{" "}
        <span className="rank-badge-shine">H40</span>{" "}
        <span className="text-[#6B2C5F]">Challenge</span>
      </h1>

      <p className="mt-4 text-base md:text-lg text-[#665C66] font-semibold">
        Game time, not exam time! 15 questions. 30 seconds each. 135 points to win.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <Label
            htmlFor="fullname"
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]"
          >
            Full Name
          </Label>
          <Input
            id="fullname"
            data-testid="input-fullname"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Morgan"
            className="mt-2 h-14 rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 focus:bg-white text-base md:text-lg font-semibold"
          />
        </div>

        <div>
          <Label
            htmlFor="designation"
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]"
          >
            Designation
          </Label>
          <Input
            id="designation"
            data-testid="input-designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Area Sales Manager"
            className="mt-2 h-14 rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 focus:bg-white text-base md:text-lg font-semibold"
          />
        </div>

        <div>
          <Label className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]">
            Department
          </Label>
          <Select value={team} onValueChange={setTeam}>
            <SelectTrigger
              data-testid="select-team"
              className="mt-2 h-14 rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 text-base md:text-lg font-semibold"
            >
              <SelectValue placeholder="Choose your department" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((t) => (
                <SelectItem
                  key={t}
                  value={t}
                  data-testid={`team-option-${t.toLowerCase()}`}
                  className="text-base font-semibold"
                >
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label
            htmlFor="location"
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#665C66]"
          >
            Location
          </Label>
          <Input
            id="location"
            data-testid="input-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Mumbai HQ"
            className="mt-2 h-14 rounded-xl border-2 border-gray-200 focus:border-[#6B2C5F] bg-gray-50 focus:bg-white text-base md:text-lg font-semibold"
          />
        </div>

        <button
          data-testid="start-quiz-button"
          disabled={!canStart}
          onClick={() =>
            onStart({
              name: name.trim(),
              designation: designation.trim(),
              team,
              location: location.trim(),
            })
          }
          className="h40-btn w-full h-16 rounded-xl text-lg md:text-xl mt-2 flex items-center justify-center gap-2"
        >
          <Trophy className="w-5 h-5" />
          Let&apos;s Play
        </button>
      </div>

      <p className="mt-6 text-xs text-[#665C66] text-center">
        Server-graded. No peeking. Good luck. 🍀
      </p>
    </div>
  );
}
