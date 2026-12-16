import { LojaEmBreve } from "@/components/LojaEmBreve";
import { PageHeader } from "@/components/ui";
import { requireProfile } from "@/lib/auth";

export default async function LojaDosCriaPage() {
  await requireProfile();
  return (
    <div>
      <PageHeader title="Loja dos CRIA" />
      <LojaEmBreve />
    </div>
  );
}
