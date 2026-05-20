export type SubmitState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<
    Record<
      | "fullName"
      | "email"
      | "providerType"
      | "practiceType"
      | "state"
      | "practiceName"
      | "website"
      | "certifications"
      | "yearsExperience"
      | "betaInterest"
      | "message",
      string
    >
  >;
};

export const initialSubmitState: SubmitState = { status: "idle" };
