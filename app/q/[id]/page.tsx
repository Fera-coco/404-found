import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

// Old links used /q/<uuid>. Send them to the readable address.
async function Go({ params }: { params: Promise<{ id: string }> }): Promise<null> {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("threads").select("section, slug").eq("id", id).maybeSingle();
  if (!data) notFound();
  permanentRedirect(`/${data.section}/${data.slug}`);
  return null;
}

export default function OldQuestionLink({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <Go params={params} />
    </Suspense>
  );
}
