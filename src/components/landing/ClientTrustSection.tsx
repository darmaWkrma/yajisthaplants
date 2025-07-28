import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { TrustedClient } from "@/types/database";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";

const fetchTrustedClients = async (): Promise<TrustedClient[]> => {
  const { data, error } = await supabase.from("trusted_clients").select("id, name").order("name");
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
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto text-center">
        <p className="text-sm font-semibold text-gray-600 tracking-wider uppercase">
          {t({ en: "Trusted by world-class brands", id: "Dipercaya oleh brand kelas dunia" })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-8 w-28" />)
          ) : clients && clients.length > 0 ? (
            clients.map((client) => (
              <span key={client.id} className="text-xl font-bold text-gray-400">
                {client.name}
              </span>
            ))
          ) : (
            <span className="text-xl font-bold text-gray-400">Your Future Clients</span>
          )}
        </div>
      </div>
    </section>
  );
};

export default ClientTrustSection;