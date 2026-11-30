import { Card, CardContent } from "@/components/ui/card";

export default function DonorCard({ donor }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 pt-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
          {donor.bloodGroup}
        </span>
        <div>
          <p className="font-medium">{donor.name}</p>
          <p className="text-sm text-muted-foreground">
            {donor.city} · Age {donor.age}
          </p>
          <a href={`tel:${donor.phone}`} className="text-sm text-primary underline">
            {donor.phone}
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
