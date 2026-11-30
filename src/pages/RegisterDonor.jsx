import { useState } from "react";
import { useNavigate } from "react-router";
import FormField from "@/components/FormField";
import PageSection from "@/components/PageSection";
import { Button } from "@/components/ui/button";
import { BLOOD_GROUPS, validateDonor } from "@/lib/validate";

const empty = { name: "", bloodGroup: "", phone: "", city: "", age: "" };

export default function RegisterDonor({ onAdd }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validateDonor(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onAdd({ ...form, name: form.name.trim(), city: form.city.trim() });
    navigate("/find");
  }

  return (
    <PageSection title="Register as Donor">
      <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <FormField label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
        <FormField label="Blood group" name="bloodGroup" options={BLOOD_GROUPS} value={form.bloodGroup} onChange={handleChange} error={errors.bloodGroup} />
        <FormField label="Phone" name="phone" placeholder="01XXXXXXXXX" value={form.phone} onChange={handleChange} error={errors.phone} />
        <FormField label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} />
        <FormField label="Age" name="age" type="number" value={form.age} onChange={handleChange} error={errors.age} />
        <Button type="submit" className="w-full">Register</Button>
      </form>
    </PageSection>
  );
}
