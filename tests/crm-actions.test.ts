import {beforeEach,describe,expect,it,vi} from "vitest";
const m=vi.hoisted(()=>({
 findCustomer:vi.fn(),findMatch:vi.fn(),createCustomer:vi.fn(),findPurchase:vi.fn(),transaction:vi.fn(),send:vi.fn(),audit:vi.fn()
}));
vi.mock("next/navigation",()=>({redirect:(path:string)=>{throw new Error("REDIRECT:"+path);}}));
vi.mock("@/lib/auth",()=>({validateAgentCsrf:vi.fn().mockResolvedValue({id:"session"})}));
vi.mock("@/lib/db",()=>({prisma:{customer:{findFirst:m.findCustomer},purchase:{findFirst:m.findPurchase},$transaction:m.transaction}}));
vi.mock("@/lib/customer",()=>({findExactCustomerMatch:m.findMatch,createCustomer:m.createCustomer}));
vi.mock("@/lib/rate-limit",()=>({enforceRateLimit:vi.fn()}));
vi.mock("@/lib/request",()=>({requestContext:vi.fn().mockResolvedValue({ip:"test"})}));
vi.mock("@/lib/audit",()=>({auditEvent:m.audit}));
vi.mock("@/lib/portal-token",()=>({createPortalToken:()=>"test-record",verifyPortalToken:()=>({customerId:"current-customer"})}));
vi.mock("@/lib/agreement/service",()=>({createAgreementDraft:vi.fn(),issueSigningRequest:vi.fn()}));
vi.mock("@/lib/pdf",()=>({generateCustomerConfirmationPdf:vi.fn()}));
vi.mock("@/lib/email",()=>({sendPurchaseConfirmation:m.send}));
import {addCustomerAction,exactLookupAction,resendConfirmationAction} from "@/app/portal/actions";
const fd=(values:Record<string,string>)=>{const f=new FormData();Object.entries({csrfToken:"a".repeat(64),...values}).forEach(([k,v])=>f.set(k,v));return f;};
const customer={id:"current-customer",customerId:"CS-2026-000042",email:"existing@example.com"};
const customerForm={firstName:"Example",lastName:"Customer",email:"existing@example.com",phone:"0400000000",address:"1 Test St",agentName:"Test agent"};
beforeEach(()=>{vi.clearAllMocks();m.findCustomer.mockResolvedValue(customer);m.findMatch.mockResolvedValue(customer);m.findPurchase.mockResolvedValue(null);});
describe("CRM agent actions",()=>{
 it("opens existing customer without creating or overwriting identity",async()=>{
  await expect(addCustomerAction(fd(customerForm))).rejects.toThrow("record=test-record");
  expect(m.findMatch).toHaveBeenCalledWith(customerForm.email,customerForm.phone);
  expect(m.createCustomer).not.toHaveBeenCalled();
 });
 it("uses original customer creation path for new records",async()=>{
  m.findMatch.mockResolvedValueOnce(null);m.createCustomer.mockResolvedValueOnce(customer);
  await expect(addCustomerAction(fd(customerForm))).rejects.toThrow("record=test-record");
  expect(m.createCustomer).toHaveBeenCalledTimes(1);
 });
 it("uses exact normalised phone lookup rather than broad name search",async()=>{
  await expect(exactLookupAction(fd({query:"0400 000 000"}))).rejects.toThrow("record=test-record");
  expect(m.findCustomer).toHaveBeenCalledWith({where:{normalizedPhone:"0400000000"}});
  await expect(exactLookupAction(fd({query:"Exam"}))).rejects.toThrow("Enter+an+exact");
 });
 it("never falls back to another purchase if the requested purchase is missing",async()=>{
  await expect(resendConfirmationAction(fd({recordToken:"test-record",agentName:"Test agent",idempotencyKey:crypto.randomUUID(),purchaseId:"wrong-purchase"}))).rejects.toThrow("selected+purchase+was+not+found");
  expect(m.findPurchase).toHaveBeenCalledWith({where:{id:"wrong-purchase",customerId:"current-customer"},include:{customer:true}});
  expect(m.transaction).not.toHaveBeenCalled();expect(m.send).not.toHaveBeenCalled();
 });
 it("does not reserve or send when an alternate recipient is invalid",async()=>{
  m.findPurchase.mockResolvedValueOnce({id:"purchase",customer,serviceType:"NETWORK_SECURITY",confirmationNumber:"reference",coverageType:"FIXED",coverageStartDate:new Date()});
  await expect(resendConfirmationAction(fd({recordToken:"test-record",agentName:"Test agent",idempotencyKey:crypto.randomUUID(),purchaseId:"purchase",recipientChoice:"alternate",alternateRecipient:"wrong"}))).rejects.toThrow("valid+alternate");
  expect(m.transaction).not.toHaveBeenCalled();expect(m.send).not.toHaveBeenCalled();
 });
});
