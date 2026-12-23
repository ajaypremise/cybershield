import { Heading, Section, Text } from "@react-email/components";
import { EmailShell } from "@/components/email/EmailShell";

export type PurchaseEmailProps = {
 customerName:string; customerId:string; confirmationNumber:string; serviceName:string; serviceAreas:readonly string[];
 address:string; saleDate:string; coverageStart:string; coverageEnd?:string; coverageDuration:string;
 intro?:string; tenure?:string; amount:string; agentName?:string; confirmationDate?:string;
};
const copy={color:"#334155",fontSize:15,lineHeight:"24px",margin:"12px 0"};
const label={color:"#64748b",fontSize:12,margin:"0 0 4px"};
const value={color:"#0b1c35",fontSize:16,fontWeight:700,margin:"0 0 16px"};
export function PurchaseConfirmationEmail(p:PurchaseEmailProps){
 return <EmailShell preview={`Purchase confirmation for ${p.serviceName} · ${p.customerId}`}>
  <Text style={{fontSize:12,color:"#087d9d",fontWeight:700,margin:"0 0 12px"}}>PURCHASE CONFIRMATION</Text>
  <Heading style={{color:"#0b1c35",fontSize:28,lineHeight:"34px",margin:"0 0 20px"}}>{p.serviceName}</Heading>
  <Text style={copy}>Dear {p.customerName},</Text>
  <Text style={copy}>{p.intro||"Thank you for choosing CyberShield. This email records the details of your confirmed purchase."}</Text>
  <Section style={{backgroundColor:"#f1f5f9",border:"1px solid #dce3ec",borderLeft:"4px solid #39c9f6",borderRadius:8,padding:"20px",margin:"24px 0"}}>
   <Text style={label}>Customer ID</Text><Text style={value}>{p.customerId}</Text>
   <Text style={label}>Confirmation reference</Text><Text style={value}>{p.confirmationNumber}</Text>
   <Text style={label}>Recorded purchase amount</Text><Text style={{...value,fontSize:24}}>{p.amount}</Text>
   <Text style={label}>Purchase date</Text><Text style={value}>{p.saleDate}</Text>
   <Text style={label}>Coverage duration</Text><Text style={value}>{p.coverageDuration}</Text>
   <Text style={label}>Coverage dates</Text><Text style={value}>{p.coverageStart}{p.coverageEnd?` – ${p.coverageEnd}`:""}</Text>
  </Section>
  <Heading as="h2" style={{color:"#0b1c35",fontSize:20,margin:"22px 0 12px"}}>Your selected service</Heading>
  <Text style={copy}>The following are service areas associated with {p.serviceName}. Your agreed scope and actual configuration determine the services provided.</Text>
  {p.serviceAreas.map(area=><Text key={area} style={{...copy,margin:"6px 0"}}>• {area}</Text>)}
  <Text style={copy}>This confirmation is a purchase record, not proof that software or security controls have been installed or activated. Please contact us if you need clarification about your service.</Text>
  <Heading as="h2" style={{color:"#0b1c35",fontSize:20,margin:"24px 0 12px"}}>Your records</Heading>
  <Text style={copy}>Your contact-information document is attached. If any purchase details are incorrect, reply to this email so we can help.</Text>
  <Text style={copy}>Kind regards,<br/><strong>{p.agentName||"CyberShield Customer Service"}</strong></Text>
 </EmailShell>;
}
export function purchaseConfirmationText(p:PurchaseEmailProps):string{
 return `Dear ${p.customerName},\n\n${p.intro||"Thank you for choosing CyberShield. This email records your confirmed "+p.serviceName+" purchase."}\n\nCustomer ID: ${p.customerId}\nConfirmation reference: ${p.confirmationNumber}\nRecorded purchase amount: ${p.amount}\nPurchase date: ${p.saleDate}\nCoverage duration: ${p.coverageDuration}\nCoverage dates: ${p.coverageStart}${p.coverageEnd?" – "+p.coverageEnd:""}\n\nService areas (subject to your agreed scope):\n${p.serviceAreas.map(area=>"• "+area).join("\n")}\n\nThis is a purchase record, not proof that software or security controls have been installed or activated. Your contact-information document is attached. Reply if any details are incorrect.\n\nKind regards,\n${p.agentName||"CyberShield Customer Service"}\n1800 997 002\ninfo@cybershieldau.com.au`;
}
