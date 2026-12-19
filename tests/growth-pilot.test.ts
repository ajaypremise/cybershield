import {beforeEach,describe,expect,it,vi} from "vitest";
import {getIndustry,growthSchema,eligibility} from "@/lib/growth-pilot";
const {email,rateLimit,audit}=vi.hoisted(()=>({email:vi.fn(),rateLimit:vi.fn(),audit:vi.fn()}));
vi.mock("@/lib/email",()=>({sendContactSubmission:email}));
vi.mock("@/lib/rate-limit",()=>({enforceRateLimit:rateLimit}));
vi.mock("@/lib/audit",()=>({auditEvent:audit}));
vi.mock("@/lib/request",()=>({requestContext:async()=>({ip:"test",userAgent:"test"})}));
vi.mock("@/lib/validation",()=>({normalizeEmail:(x:string)=>x.toLowerCase()}));
import {submitGrowthApplication} from "@/app/digital/growth-pilot/actions";
const valid={name:"Test Applicant",company:"Sample business",businessWebsite:"example.com.au",email:"test@example.com",phone:"0400 000 000",industry:"epoxy",area:"Perth",running:"no",budget:"1500-3000",ready:"yes",established:"yes",decisionMaker:"yes",capacity:"yes",consent:"on",website:""};
function form(overrides:Record<string,string>={}){const d=new FormData();for(const [k,v] of Object.entries({...valid,...overrides}))d.set(k,v);return d;}
describe("growth pilot",()=>{
 beforeEach(()=>{vi.resetAllMocks();email.mockResolvedValue("message-id");rateLimit.mockResolvedValue(undefined);audit.mockResolvedValue(undefined);});
 it("allowlists industry variants and rejects unknown query values",()=>{expect(getIndustry("garage-doors")?.name).toBe("Garage door installation");expect(getIndustry("anything-else")).toBeUndefined();expect(getIndustry(["epoxy"])).toBeUndefined();});
 it("validates Australian numbers and consent",()=>{expect(growthSchema.safeParse(valid).success).toBe(true);expect(growthSchema.safeParse({...valid,phone:"+1 555 555 1234"}).success).toBe(false);expect(growthSchema.safeParse({...valid,consent:"off"}).success).toBe(false);});
 it("assesses eligibility on server",()=>{expect(eligibility(growthSchema.parse(valid))).toBe("qualified");expect(eligibility(growthSchema.parse({...valid,budget:"below"}))).toBe("budget");});
 it("sends qualified applications to existing enquiry email and returns success only after delivery",async()=>{const result=await submitGrowthApplication({status:"idle"},form());expect(result.status).toBe("received");expect(result.eventId).toBeTruthy();expect(email).toHaveBeenCalledWith(expect.objectContaining({topic:"Google Ads Growth Pilot",message:expect.stringContaining("QUALIFIED APPLICATION")}));});
 it("rejects low budgets without emailing",async()=>{expect((await submitGrowthApplication({status:"idle"},form({budget:"below"}))).status).toBe("ineligible-budget");expect(email).not.toHaveBeenCalled();});
 it("rejects unready applicants and spam",async()=>{expect((await submitGrowthApplication({status:"idle"},form({ready:"no"}))).status).toBe("ineligible-criteria");expect((await submitGrowthApplication({status:"idle"},form({website:"spam"}))).status).toBe("invalid");expect(email).not.toHaveBeenCalled();});
 it("does not report success if email fails",async()=>{email.mockRejectedValue(new Error("provider unavailable"));expect((await submitGrowthApplication({status:"idle"},form())).status).toBe("failed");});
 it("blocks rate limited requests",async()=>{rateLimit.mockRejectedValue(new Error("limited"));expect((await submitGrowthApplication({status:"idle"},form())).status).toBe("limited");expect(email).not.toHaveBeenCalled();});
});
