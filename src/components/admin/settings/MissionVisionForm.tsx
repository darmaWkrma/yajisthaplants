import { Control } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/contexts/i18n";

interface MissionVisionFormProps {
  control: Control<any>;
}

const MissionVisionForm = ({ control }: MissionVisionFormProps) => {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t({ en: "Mission & Vision", id: "Misi & Visi" })}</CardTitle>
        <CardDescription>{t({ en: "Content for the mission and vision cards.", id: "Konten untuk kartu misi dan visi." })}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={control}
          name="mission_title_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Misi (ID)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="mission_title_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mission Title (EN)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="mission_content_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Konten Misi (ID)</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="mission_content_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mission Content (EN)</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <hr className="my-4"/>
        <FormField
          control={control}
          name="vision_title_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Visi (ID)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="vision_title_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Vision Title (EN)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="vision_content_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Konten Visi (ID)</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="vision_content_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Vision Content (EN)</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
};

export default MissionVisionForm;