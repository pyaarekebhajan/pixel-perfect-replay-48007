import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  campuses,
  classesForCampus,
  isValidIndianMobileNumber,
  site,
  type CampusId,
  type SchoolClassId,
} from "@/content/site";

type AdmissionsFormProps = {
  initialCampusId?: CampusId;
  initialClassId?: SchoolClassId;
};

type FormFeedback = {
  kind: "error" | "success";
  message: string;
};

export function AdmissionsForm({ initialCampusId, initialClassId }: AdmissionsFormProps) {
  const [campusId, setCampusId] = useState<CampusId | "">(initialCampusId ?? "");
  const [classId, setClassId] = useState<SchoolClassId | "">(() => {
    if (!initialCampusId || !initialClassId) return "";
    return classesForCampus(initialCampusId).some((item) => item.id === initialClassId)
      ? initialClassId
      : "";
  });
  const [consent, setConsent] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const availableClasses = campusId ? classesForCampus(campusId) : [];

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const studentName = String(values.get("studentName") ?? "").trim();
    const parentName = String(values.get("parentName") ?? "").trim();
    const mobile = String(values.get("mobile") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const validCampus = campuses.some((campus) => campus.id === campusId);
    const validClass = availableClasses.some((schoolClass) => schoolClass.id === classId);
    const validEmail = email.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      !studentName ||
      !parentName ||
      !isValidIndianMobileNumber(mobile) ||
      !validCampus ||
      !validClass ||
      !validEmail ||
      !consent
    ) {
      setFeedback({ kind: "error", message: site.admissions.form.validationMessage });
      return;
    }

    setFeedback({ kind: "success", message: site.admissions.form.previewNotice });
  }

  return (
    <form className="admissions-form" onSubmit={submitEnquiry} onChange={() => setFeedback(null)} noValidate>
      <div className="admissions-fields-grid">
        <div className="form-field">
          <label htmlFor="student-name">{site.admissions.form.studentNameLabel}</label>
          <Input id="student-name" name="studentName" autoComplete="off" required />
        </div>
        <div className="form-field">
          <label htmlFor="parent-name">{site.admissions.form.parentNameLabel}</label>
          <Input id="parent-name" name="parentName" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="mobile-number">{site.admissions.form.mobileLabel}</label>
          <Input
            id="mobile-number"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            placeholder={site.admissions.form.mobilePlaceholder}
            aria-describedby="mobile-hint"
            required
          />
          <p className="field-hint" id="mobile-hint">
            {site.admissions.form.mobileHint}
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="email-address">{site.admissions.form.emailLabel}</label>
          <Input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={site.admissions.form.emailPlaceholder}
          />
        </div>
        <div className="form-field">
          <label htmlFor="campus-select">{site.admissions.form.campusLabel}</label>
          <Select
            value={campusId}
            onValueChange={(value) => {
              setCampusId(value as CampusId);
              setClassId("");
              setFeedback(null);
            }}
          >
            <SelectTrigger id="campus-select" aria-label={site.admissions.form.campusLabel}>
              <SelectValue placeholder={site.admissions.form.campusPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {campuses.map((campus) => (
                <SelectItem key={campus.id} value={campus.id}>
                  {campus.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="form-field">
          <label htmlFor="class-select">{site.admissions.form.classLabel}</label>
          <Select
            value={classId}
            onValueChange={(value) => {
              setClassId(value as SchoolClassId);
              setFeedback(null);
            }}
            disabled={!campusId}
          >
            <SelectTrigger id="class-select" aria-label={site.admissions.form.classLabel}>
              <SelectValue
                placeholder={
                  campusId
                    ? site.admissions.form.classPlaceholder
                    : site.admissions.form.classDisabledPlaceholder
                }
              />
            </SelectTrigger>
            <SelectContent>
              {availableClasses.map((schoolClass) => (
                <SelectItem key={schoolClass.id} value={schoolClass.id}>
                  {schoolClass.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="consent-row">
        <Checkbox
          id="contact-consent"
          checked={consent}
          onCheckedChange={(checked) => {
            setConsent(checked === true);
            setFeedback(null);
          }}
        />
        <label htmlFor="contact-consent">{site.admissions.form.consentLabel}</label>
      </div>

      <div className="admissions-submit-row">
        <Button type="submit" size="lg" className="admissions-submit-button">
          {site.admissions.form.submitLabel}
        </Button>
        {feedback ? (
          <p
            className={`form-feedback ${feedback.kind === "error" ? "form-feedback-error" : "form-feedback-success"}`}
            role={feedback.kind === "error" ? "alert" : "status"}
          >
            {feedback.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}