import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { TrustedClient } from "@/types/database";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";

const fetchTrustedClients = async (): Promise<TrustedClient[]> => {
  const { data, error } = await supabase.from("trusted_clients").select("*").order("name");
  if (error) throw new Error(error.message);
  return data || [];
};

const ClientTrustSection = () => {
  const { t } = useI18n();
  const { data: clients, isLoading } = useQuery({
    queryKey: ["trusted_clients_public"],
    queryFn: fetchTrustedClients,
  });

  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto text-center">
        <h3 className="text-lg font-semibold text-muted-foreground tracking-wider uppercase">
          {t({ en: "Our Clients", id: "Klien Kami" })}
        </h3>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-x-12 md:gap-x-16 gap-y-6">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-10 w-32" />)
          ) : clients && clients.length > 0 ? (
            clients.map((client) => (
              client.image_url ? (
                <img
                  key={client.id}
                  src={client.image_url}
                  alt={client.name}
                  className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-110"
                  style={{ filter: 'invert(100%) grayscale(100%)', opacity: 0.7 }}
                />
              ) : (
                <span key={client.id} className="text-xl font-bold text-muted-foreground">
                  {client.name}
                </span>
              )
            ))
          ) : (
            <p className="text-muted-foreground">{t({ en: "Your future clients will be displayed here.", id: "Klien masa depan Anda akan ditampilkan di sini." })}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ClientTrustSection;