export const printerServices = {
 hp: {brand:"HP", title:"HP office printer installation", intro:"Set up an HP printer for your workplace, from connecting employee computers to configuring shared printing and scanning.", models:"HP LaserJet, OfficeJet and compatible business models", details:"We review your HP model, operating systems, network and printing requirements before agreeing on the installation.", faqs:[
 {question:"Can you install an HP LaserJet or OfficeJet for an office?",answer:"We can review supported models and arrange setup for the workplace. Compatibility and availability depend on the printer, network and computers."},
 {question:"Can our team print from multiple PCs?",answer:"We can help plan and configure shared or network printing for compatible equipment. Tell us how many users and devices are involved."},
 {question:"Can you set up scanning?",answer:"We can assess your model’s supported scanning options and configure the agreed workflow."},
 {question:"Are you HP?",answer:"No. CyberShield is an independent IT service provider. For manufacturer warranty, official account services or subscriptions, contact HP directly."}]},
 canon: {brand:"Canon",title:"Canon office printer installation",intro:"Connect a Canon printer to your business computers and office network, with setup tailored to your team’s printing and scanning requirements.",models:"Canon imageCLASS, MAXIFY and compatible business models",details:"We review the Canon model, workplace connection method and any document-scanning needs to identify compatible setup options.",faqs:[
 {question:"Can you configure Canon imageCLASS or MAXIFY printers?",answer:"We can assess supported Canon models and the requirements of your workplace before arranging installation."},
 {question:"Can you connect a Canon printer to an office PC?",answer:"We can review compatible drivers and connection methods, then configure the agreed business printing setup."},
 {question:"Can you help with wireless and shared office printing?",answer:"Yes, where the printer and network support it. Tell us about your workplace, equipment and number of users."},
 {question:"Are you Canon?",answer:"No. CyberShield is an independent IT service provider. For manufacturer warranty, official account services or subscriptions, contact Canon directly."}]}
} as const;
export type PrinterBrand = keyof typeof printerServices;
export function isPrinterBrand(value:string):value is PrinterBrand{return Object.prototype.hasOwnProperty.call(printerServices,value);}
export const printerNeeds=["New office printer installation","Office Wi-Fi / network configuration","Connect office computers","Shared printing and scanning","Other business printer project"] as const;
