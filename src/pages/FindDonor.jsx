import { useState } from "react";
import DonorCard from "@/components/DonorCard";
import FormField from "@/components/FormField";
import PageSection from "@/components/PageSection";
import { BLOOD_GROUPS } from "@/lib/validate";

export default function FindDonor({ donors }) {
  const [group, setGroup] = useState("");
  const [city, setCity] = useState("");

  const visible = donors.filter(
    (d) => (!group || d.bloodGroup === group) && d.city.toLowerCase().includes(city.trim().toLowerCase()),
  );

  return (
    <PageSection title="Find Donor">
      <div className="grid gap-3 sm:grid-cols-2">
        <FormField label="Blood group" name="group" options={BLOOD_GROUPS} value={group} onChange={(e) => setGroup(e.target.value)} />
        <FormField label="City" name="city" placeholder="e.g. Dhaka" value={city} onChange={(e) => setCity(e.target.value)} />
      </div>
      {visible.length === 0 ? (
        <p className="text-muted-foreground">No donors found.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((d) => (
            <DonorCard key={d.id} donor={d} />
          ))}
        </div>
      )}
    </PageSection>
  );
}
