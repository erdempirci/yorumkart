import { requireBusiness } from "@/lib/auth";
import { ReplyTool } from "@/components/reply-tool";

export const dynamic = "force-dynamic";

export default async function Cevap() {
  const b = await requireBusiness();
  return <ReplyTool business={b.name} />;
}
