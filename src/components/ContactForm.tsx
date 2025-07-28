import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nama harus memiliki setidaknya 2 karakter." }),
  email: z.string().email({ message: "Alamat email tidak valid." }),
  message: z.string().min(10, { message: "Pesan harus memiliki setidaknya 10 karakter." }),
});

const ContactForm = () => {
  const { t } = useI18n();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const { error } = await supabase.from("contact_submissions").insert(values);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Message sent successfully!", id: "Pesan berhasil terkirim!" }));
      form.reset();
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    mutation.mutate(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Full Name", id: "Nama Lengkap" })}</FormLabel>
              <FormControl>
                <Input placeholder={t({ en: "Your Name", id: "Nama Anda" })} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Email Address", id: "Alamat Email" })}</FormLabel>
              <FormControl>
                <Input type="email" placeholder={t({ en: "you@example.com", id: "anda@contoh.com" })} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Message", id: "Pesan" })}</FormLabel>
              <FormControl>
                <Textarea rows={5} placeholder={t({ en: "How can we help you?", id: "Ada yang bisa kami bantu?" })} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={mutation.isPending} className="w-full">
          {mutation.isPending ? t({ en: "Sending...", id: "Mengirim..." }) : t({ en: "Send Message", id: "Kirim Pesan" })}
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;