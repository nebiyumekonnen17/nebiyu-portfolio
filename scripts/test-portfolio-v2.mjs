import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const origin = "http://127.0.0.1:3000";
const routes = ["/","/projects","/aws","/skills","/credentials","/about","/contact",...["degissnap","naep","nehas-digital-signage","fsss-limat-pos","aradacart","girar-pos","fsss-telegram-bot","mezmur-music","axeen","marakiye","uniguzo"].map(s=>"/projects/"+s)];
await mkdir("portfolio-qa",{recursive:true});
const browser=await chromium.launch();
try {
 for(const width of [375,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  for(const route of routes){
   const response=await page.goto(origin+route);
   assert.equal(response?.status(),200,route);
   await page.locator("main h1").first().waitFor();
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator("main").count(),1,route);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+" overflows at "+width);
   if(width===375||width===1440) await page.screenshot({path:"portfolio-qa/"+width+"-"+(route.slice(1).replaceAll("/","-")||"home")+".png",fullPage:true});
  }
  await page.goto(origin);
  await page.getByRole("button",{name:"Switch to light mode"}).click();
  assert.equal(await page.locator("#portfolio-shell").getAttribute("data-theme"),"light");
  await page.reload();
  await page.locator('#portfolio-shell[data-theme="light"]').waitFor();
  await page.screenshot({path:"portfolio-qa/"+width+"-home-light.png",fullPage:true});
  if(width===375){await page.getByRole("button",{name:"Open menu"}).click(); await page.getByRole("dialog",{name:"Site navigation"}).waitFor(); await page.keyboard.press("Escape"); assert.equal(await page.getByRole("dialog").count(),0);}
  await page.goto(origin+"/projects");
  await page.getByRole("searchbox").fill("Girar");
  await page.getByRole("link",{name:"View Girar POS project details"}).waitFor();
  await page.goto(origin+"/links");
  assert.equal(await page.locator("#portfolio-shell").count(),0);
  await page.close();
 }
} finally {await browser.close();}
console.log("Portfolio route, responsive, theme, navigation, search and link-hub isolation checks passed");
