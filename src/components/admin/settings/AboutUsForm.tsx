import { Control } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/contexts/i18n";

interface AboutUsFormProps {
  control: Control<any>;
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  imagePreview: string | null;
}

const AboutUsForm = ({ control, handleFileChange, imagePreview }: AboutUsFormProps) => {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t({ en: "About Us Section", id: "Bagian Tentang Kami" })}</CardTitle>
        <CardDescription>{t({ en: "Content for the about us section on the homepage.", id: "Konten untuk bagian tentang kami di halaman beranda." })}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={control}
          name="about_us_title_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul (ID)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="about_us_title_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title (EN)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="about_us_content_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Konten (ID)</FormLabel>
              <FormControl>
                <Textarea rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="about_us_content_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content (EN)</FormLabel>
              <FormControl>
                <Textarea rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="about_us_image"
          render={() => (
            <FormItem>
              <FormLabel>Gambar Tentang Kami</FormLabel>
              <FormControl>
                <Input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </FormControl>
              <FormDescription>
                {t({ en: "Choose a file to upload. This will replace the existing image URL.", id: "Pilih file untuk diunggah. Ini akan menggantikan URL gambar yang ada." })}
              </FormDescription>
              {imagePreview && (
                <div className="mt-2">
                  <img src={imagePreview} alt="Preview" className="w-full h-auto rounded-md max-h-48 object-contain border p-2" />
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
};

export default AboutUsForm;