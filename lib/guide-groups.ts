import type { Guide } from "./guide-content";
export const groups=["Wi-Fi & Internet","Computers & Devices","Printers","Smart TV & Streaming","Network security","Accounts & Privacy"] as const;
export type GuideGroup=typeof groups[number];
export function guideGroup(category:Guide["category"]):GuideGroup{
 switch(category){case "Device security":return "Computers & Devices";case "Privacy":case "Account security":return "Accounts & Privacy";default:return category;}
}
export function groupGuides(guides:Guide[]){return groups.map(group=>({group,guides:guides.filter(guide=>guideGroup(guide.category)===group)})).filter(item=>item.guides.length);}
