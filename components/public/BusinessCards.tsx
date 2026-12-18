import { Globe, Wrench, Mail, Monitor, Network, ShieldCheck } from "lucide-react";
import { businessServices } from "@/lib/business-services";
import { ServiceCard } from "@/components/public/SiteShell";
const icons=[Globe,Wrench,Mail,Monitor,Network,ShieldCheck];
export function BusinessCards(){return <div className="business-services-grid">{businessServices.map((service,i)=><ServiceCard key={service.slug} icon={icons[i]} title={service.title} description={service.desc} items={service.items} href={"/business/"+service.slug}/>)}</div>}
