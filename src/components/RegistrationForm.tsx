import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { COURSES, BUDGET_OPTIONS, STATUS_OPTIONS, INTAKE_YEARS } from "@/data/courses";
import { useToast } from "@/hooks/use-toast";
import { Send, User, Phone, GraduationCap, Globe, DollarSign, MapPin, FileText, Mail, Loader2 } from "lucide-react";

const COUNTRIES = [
  "United Kingdom", "United States", "Canada", "Australia", "Germany",
  "France", "Turkey", "Malaysia", "China", "India", "South Korea",
  "Japan", "Russia", "Italy", "Spain", "Netherlands", "Sweden",
  "Ireland", "New Zealand", "Singapore", "UAE", "South Africa",
  "Poland", "Czech Republic", "Hungary", "Cyprus", "Georgia",
];

const RegistrationForm = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [courseSearch, setCourseSearch] = useState("");
  const [countrySearch, setCountrySearch] = useState("");

  const toggleCourse = (course: string) => {
    setSelectedCourses(prev =>
      prev.includes(course)
        ? prev.filter(c => c !== course)
        : prev.length < 3 ? [...prev, course] : prev
    );
  };

  const toggleCountry = (country: string) => {
    setSelectedCountries(prev =>
      prev.includes(country)
        ? prev.filter(c => c !== country)
        : prev.length < 3 ? [...prev, country] : prev
    );
  };

  const filteredCourses = COURSES.filter(c =>
    c.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const filteredCountries = COUNTRIES.filter(c =>
    c.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      whatsapp: formData.get("whatsapp"),
      parentPhone: formData.get("parentPhone"),
      status: formData.get("status"),
      levelCompleted: formData.get("levelCompleted"),
      results: formData.get("results"),
      yearCompleted: formData.get("yearCompleted"),
      courses: selectedCourses,
      countries: selectedCountries,
      budget: formData.get("budget"),
      intakeYear: formData.get("intakeYear"),
      region: formData.get("region"),
      description: formData.get("description"),
      email: formData.get("email"),
    };

    // Validate required fields
    if (!data.fullName || !data.phone || !data.email || !data.status) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (selectedCourses.length === 0) {
      toast({
        title: "Select courses",
        description: "Please select at least one course.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (selectedCountries.length === 0) {
      toast({
        title: "Select countries",
        description: "Please select at least one preferred country.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    // For now, simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Registration submitted! ✅",
      description: "We'll get back to you shortly. Thank you!",
    });

    setLoading(false);
    (e.target as HTMLFormElement).reset();
    setSelectedCourses([]);
    setSelectedCountries([]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Personal Info */}
      <Section icon={<User className="w-5 h-5" />} title="Personal Information">
        <FormField label="Full Name (Three Names)" required>
          <Input name="fullName" placeholder="e.g. John Doe Smith" required />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Phone Number" required>
            <Input name="phone" type="tel" placeholder="+255 7XX XXX XXX" required />
          </FormField>
          <FormField label="WhatsApp Number">
            <Input name="whatsapp" type="tel" placeholder="+255 7XX XXX XXX" />
          </FormField>
        </div>

        <FormField label="Parent's Phone Number">
          <Input name="parentPhone" type="tel" placeholder="+255 7XX XXX XXX" />
        </FormField>

        <FormField label="Email Address" required>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input name="email" type="email" placeholder="your@email.com" className="pl-10" required />
          </div>
        </FormField>

        <FormField label="Status" required>
          <Select name="status" required>
            <SelectTrigger>
              <SelectValue placeholder="Select your status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map(s => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </Section>

      {/* Education */}
      <Section icon={<GraduationCap className="w-5 h-5" />} title="Education Background">
        <FormField label="Level Completed">
          <Input name="levelCompleted" placeholder="e.g. A-Level, Diploma, Degree" />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Results">
            <Input name="results" placeholder="e.g. Division I, GPA 3.8" />
          </FormField>
          <FormField label="Year Completed">
            <Input name="yearCompleted" placeholder="e.g. 2024" />
          </FormField>
        </div>
      </Section>

      {/* Courses */}
      <Section icon={<FileText className="w-5 h-5" />} title="Preferred Courses (select up to 3)">
        <Input
          placeholder="Search courses..."
          value={courseSearch}
          onChange={(e) => setCourseSearch(e.target.value)}
          className="mb-3"
        />
        {selectedCourses.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedCourses.map(c => (
              <span
                key={c}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-primary text-primary-foreground cursor-pointer"
                onClick={() => toggleCourse(c)}
              >
                {c} ✕
              </span>
            ))}
          </div>
        )}
        <div className="max-h-48 overflow-y-auto space-y-1 rounded-lg border border-border p-2 bg-card">
          {filteredCourses.map(course => (
            <label
              key={course}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer transition-colors"
            >
              <Checkbox
                checked={selectedCourses.includes(course)}
                onCheckedChange={() => toggleCourse(course)}
                disabled={!selectedCourses.includes(course) && selectedCourses.length >= 3}
              />
              <span className="text-sm">{course}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Country & Budget */}
      <Section icon={<Globe className="w-5 h-5" />} title="Preferred Countries (select up to 3)">
        <Input
          placeholder="Search countries..."
          value={countrySearch}
          onChange={(e) => setCountrySearch(e.target.value)}
          className="mb-3"
        />
        {selectedCountries.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedCountries.map(c => (
              <span
                key={c}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-secondary text-secondary-foreground cursor-pointer"
                onClick={() => toggleCountry(c)}
              >
                {c} ✕
              </span>
            ))}
          </div>
        )}
        <div className="max-h-48 overflow-y-auto space-y-1 rounded-lg border border-border p-2 bg-card">
          {filteredCountries.map(country => (
            <label
              key={country}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer transition-colors"
            >
              <Checkbox
                checked={selectedCountries.includes(country)}
                onCheckedChange={() => toggleCountry(country)}
                disabled={!selectedCountries.includes(country) && selectedCountries.length >= 3}
              />
              <span className="text-sm">{country}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Budget & Intake */}
      <Section icon={<DollarSign className="w-5 h-5" />} title="Budget & Intake">
        <FormField label="Budget (USD)" required>
          <Select name="budget" required>
            <SelectTrigger>
              <SelectValue placeholder="Select your budget range" />
            </SelectTrigger>
            <SelectContent>
              {BUDGET_OPTIONS.map(b => (
                <SelectItem key={b} value={b}>{b}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Intake Year" required>
          <Select name="intakeYear" required>
            <SelectTrigger>
              <SelectValue placeholder="Select intake year" />
            </SelectTrigger>
            <SelectContent>
              {INTAKE_YEARS.map(y => (
                <SelectItem key={y} value={y}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </Section>

      {/* Region */}
      <Section icon={<MapPin className="w-5 h-5" />} title="Location">
        <FormField label="Region" required>
          <Input name="region" placeholder="e.g. Dar es Salaam, Arusha, Mwanza" required />
        </FormField>
      </Section>

      {/* Description */}
      <Section icon={<FileText className="w-5 h-5" />} title="Additional Information">
        <FormField label="Describe what you want">
          <Textarea
            name="description"
            placeholder="Tell us more about your goals, preferences, and any questions you have..."
            rows={4}
          />
        </FormField>
      </Section>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full h-14 text-lg font-semibold bg-secondary text-secondary-foreground rounded-xl shadow-lg hover:opacity-90 transition-opacity"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
        ) : (
          <Send className="w-5 h-5 mr-2" />
        )}
        {loading ? "Submitting..." : "Submit Registration"}
      </Button>
    </form>
  );
};

const Section = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 pb-2 border-b border-border">
      <span className="text-secondary">{icon}</span>
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
    </div>
    {children}
  </div>
);

const FormField = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
  <div className="space-y-2">
    <Label className="text-sm font-medium text-foreground">
      {label}
      {required && <span className="text-destructive ml-1">*</span>}
    </Label>
    {children}
  </div>
);

export default RegistrationForm;
