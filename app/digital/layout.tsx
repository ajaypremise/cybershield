import type {ReactNode} from "react";
import type {Viewport} from "next";
import s from "./digital.module.css";

export const viewport:Viewport={themeColor:"#171717",colorScheme:"dark",width:"device-width",initialScale:1};

export default function DigitalLayout({children}:{children:ReactNode}){
 return <div className={s.page}>{children}</div>;
}
