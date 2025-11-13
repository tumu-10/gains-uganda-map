import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Send } from "lucide-react";
import gainsData from "@/data/gains.json";

const Feedback = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    district: "",
    email: "",
    comments: "",
    confirmGain: false,
  });

  const districts = gainsData.map((d) => d.name).sort();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission (would connect to backend in production)
    setTimeout(() => {
      toast({
        title: "Feedback Submitted!",
        description: "Thank you for your contribution. Your feedback helps us keep information accurate.",
      });
      setFormData({
        name: "",
        district: "",
        email: "",
        comments: "",
        confirmGain: false,
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent to-background py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <MessageSquare className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
              Share Your Feedback
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help us maintain accurate information. Confirm achievements in your district or
              provide updates on their status.
            </p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Feedback Form</CardTitle>
              <CardDescription>
                All fields marked with * are required. Your feedback will help improve our data accuracy.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                {/* District */}
                <div className="space-y-2">
                  <Label htmlFor="district">District *</Label>
                  <Select
                    value={formData.district}
                    onValueChange={(value) => setFormData({ ...formData, district: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Comments */}
                <div className="space-y-2">
                  <Label htmlFor="comments">Comments *</Label>
                  <Textarea
                    id="comments"
                    value={formData.comments}
                    onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                    placeholder="Share your observations about the achievements in your district. Confirm their existence or provide updates on their current status..."
                    className="min-h-[150px]"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Be specific about which projects or achievements you're commenting on.
                  </p>
                </div>

                {/* Confirm Gain */}
                <div className="flex items-start space-x-3 bg-accent p-4 rounded-lg">
                  <Checkbox
                    id="confirm"
                    checked={formData.confirmGain}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, confirmGain: checked as boolean })
                    }
                  />
                  <div className="space-y-1">
                    <Label htmlFor="confirm" className="text-sm font-medium cursor-pointer">
                      I can confirm these achievements exist in my district
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Check this if you're verifying the presence of listed achievements
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Submitting...</>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Feedback
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-secondary mb-2">Why Your Feedback Matters</h3>
                <p className="text-sm text-muted-foreground">
                  Community verification helps ensure our data remains accurate and up-to-date,
                  contributing to transparent governance.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-secondary mb-2">Privacy Note</h3>
                <p className="text-sm text-muted-foreground">
                  Your personal information is protected. We only use your feedback to improve
                  our records and may contact you for clarification if needed.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Feedback;
