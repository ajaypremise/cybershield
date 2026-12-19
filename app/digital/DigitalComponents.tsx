import type {ReactNode} from "react";
import type {LucideIcon} from "lucide-react";
import s from "./digital.module.css";

export function DigitalSection({children,id,tone="light",className=""}:{children:ReactNode;id?:string;tone?:"light"|"dark";className?:string}){
 return <section id={id} className={[tone==="light"?s.section+" "+s.light:s.band,className].filter(Boolean).join(" ")}>{children}</section>;
}
export function DigitalFeatureCard({icon:Icon,title,text}:{icon:LucideIcon;title:string;text:string}){
 return <article className={s.card}><div className={s.icon}><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></article>;
}
export function DigitalLink({children,href,variant="primary",tracking}:{children:ReactNode;href:string;variant?:"primary"|"secondary"|"text";tracking?:string}){
 return <a className={variant==="text"?s.textLink:s[variant]} href={href} data-growth-cta={tracking}>{children}</a>;
}
