import {ImageResponse} from "next/og";
export const runtime="edge";
export const alt="CyberShield Digital — 15 days of Google Ads management, zero management fees";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#171717",color:"#f4f1e8",padding:68,border:"1px solid #353535"}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:25,letterSpacing:3}}><span>CYBERSHIELD DIGITAL</span><span style={{color:"#c4db86"}}>GROWTH PILOT</span></div><div style={{display:"flex",flexDirection:"column",fontSize:70,lineHeight:1.08,fontWeight:700,letterSpacing:-3}}><span>15 days of Google Ads</span><span>management.</span><span style={{color:"#c4db86"}}>Zero management fees.</span></div><div style={{display:"flex",justifyContent:"space-between",fontSize:23,color:"#c5c5c5"}}><span>Five selected Australian businesses</span><span>Ad spend separate · A$1,500+ monthly budget</span></div></div>,size);}
