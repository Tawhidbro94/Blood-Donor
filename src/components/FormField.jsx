import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// A labelled input (or dropdown when `options` is given) with an error message
export default function FormField({ label, name, error, options, ...props }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {options ? (
        <select
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm aria-invalid:border-destructive"
          {...props}
        >
          <option value="">Select...</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <Input id={name} name={name} aria-invalid={Boolean(error)} {...props} />
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
