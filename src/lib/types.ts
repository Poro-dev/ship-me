export type Locale = "en" | "es";

export interface CommandBlock {
  label: string;
  command: string;
  note?: string;
  type?: "terminal" | "instruction";
  bullets?: string[];
}

export interface VerificationCheck {
  instruction: string;
  command?: string;
  expectedOutput?: string;
}

export interface GuideStep {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  estimatedMinutes: number;
  analogy: string;
  explanation: string;
  commands: CommandBlock[];
  verification: VerificationCheck;
  tips?: string[];
  links?: { label: string; url: string }[];
}
