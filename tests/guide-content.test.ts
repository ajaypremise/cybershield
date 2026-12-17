import { describe, expect, it } from "vitest";
import { guideSchema, guideSlug, checkGuide, starterGuide } from "../lib/guide-content";
describe("guide content",()=>{
 it("validates the starter guide",()=>{expect(guideSchema.safeParse(starterGuide).success).toBe(true);expect(checkGuide(starterGuide)).toEqual([]);});
 it("rejects unsafe URL slugs",()=>{for(const x of ["../admin","bad slug","a","<script>","hello/world"])expect(guideSlug.safeParse(x).success).toBe(false);});
 it("requires reliable reference links and content",()=>{expect(guideSchema.safeParse({...starterGuide,sources:[]}).success).toBe(false);expect(guideSchema.safeParse({...starterGuide,sources:[{title:"Unsafe",url:"javascript:alert(1)"}]}).success).toBe(false);expect(guideSchema.safeParse({...starterGuide,steps:[]}).success).toBe(false);});
 it("flags repeated content",()=>{expect(checkGuide({...starterGuide,steps:[starterGuide.steps[0],starterGuide.steps[0],starterGuide.steps[0]]}).length).toBeGreaterThan(0);});
});
