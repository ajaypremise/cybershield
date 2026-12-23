import { describe, expect, it, vi } from "vitest";
vi.mock("@/lib/db",()=>({prisma:{adminAuditEvent:{findFirst:vi.fn().mockResolvedValue(null)}}}));
import {getCustomerMessage, getCustomerMessagePreviews, isMessageKey, renderMessageBody} from "@/lib/customer-message-templates";
const details={customerName:"Example Customer",customerId:"CS-2026-000042"};
describe("customer message templates",()=>{
 it("lists approved message types and rejects unknown types",async()=>{
  const previews=await getCustomerMessagePreviews(details);
  expect(previews.map(x=>x.key)).toEqual(["FIREWALL_6","SERVICE_UPDATE","SERVICE_FOLLOWUP"]);
  expect(isMessageKey("unknown")).toBe(false);
  for(const p of previews){expect(p.html).toContain(details.customerId);expect(p.text).toContain(details.customerId);expect(p.html).not.toContain("{{customerName}}");}
 });
 it("does not claim an upgrade or new purchase",async()=>{
  const p=await getCustomerMessage("SERVICE_UPDATE",details);
  expect(p.text).toContain("No purchase, upgrade or change has been made");
 });
 it("escapes customer and admin-entered text and binds a preview to customer details",async()=>{
  const content=renderMessageBody("<script>","<img src=x>",{...details,customerName:"A < B"});
  expect(content.html).not.toContain("<script>");expect(content.html).not.toContain("<img src=x>");expect(content.html).toContain("A &lt; B");
  const one=await getCustomerMessage("SERVICE_FOLLOWUP",details),two=await getCustomerMessage("SERVICE_FOLLOWUP",{...details,customerName:"Changed"});
  expect(one.version).not.toBe(two.version);
 });
});
