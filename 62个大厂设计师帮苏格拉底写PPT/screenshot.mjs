import { chromium } from 'playwright';
import path from 'path';

const DIR = '/home/01fish/TT/项目1：01fish-assistant/归档/62个大厂设计师帮苏格拉底写PPT';

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ deviceScaleFactor: 2 });

  // 1. Header image
  console.log('Screenshotting header...');
  const page1 = await context.newPage();
  await page1.setViewportSize({ width: 900, height: 600 });
  await page1.goto(`file://${DIR}/62个大厂设计师帮苏格拉底写PPT_头图.html`, { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500); // wait for fonts
  const cover = await page1.$('#cover');
  if (cover) {
    await cover.screenshot({ path: path.join(DIR, '头图.png') });
    console.log('  -> 头图.png');
  } else {
    // fallback: screenshot .cover
    const coverAlt = await page1.$('.cover');
    if (coverAlt) {
      await coverAlt.screenshot({ path: path.join(DIR, '头图.png') });
      console.log('  -> 头图.png (via .cover)');
    }
  }
  await page1.close();

  // 2. 配图_古希腊_阳光明媚.html - 4 panel-box elements
  console.log('Screenshotting 古希腊+阳光明媚...');
  const page2 = await context.newPage();
  await page2.setViewportSize({ width: 960, height: 800 });
  await page2.goto(`file://${DIR}/配图_古希腊_阳光明媚.html`, { waitUntil: 'networkidle' });
  await page2.waitForTimeout(2000);
  const panelBoxes = await page2.$$('.panel-box');
  const nameMap1 = ['配图-1.png', '配图-2.png', '配图-3.png', '配图-4.png'];
  for (let i = 0; i < panelBoxes.length && i < 4; i++) {
    await panelBoxes[i].screenshot({ path: path.join(DIR, nameMap1[i]) });
    console.log(`  -> ${nameMap1[i]}`);
  }
  await page2.close();

  // 3. 配图_国企_TED.html - 4 illustration panels
  console.log('Screenshotting 国企+TED...');
  const page3 = await context.newPage();
  await page3.setViewportSize({ width: 960, height: 800 });
  await page3.goto(`file://${DIR}/配图_国企_TED.html`, { waitUntil: 'networkidle' });
  await page3.waitForTimeout(2000);
  const panels3 = await page3.$$('.illustration');
  const nameMap2 = ['配图-5.png', '配图-6.png', '配图-7.png', '配图-8.png'];
  for (let i = 0; i < panels3.length && i < 4; i++) {
    await panels3[i].screenshot({ path: path.join(DIR, nameMap2[i]) });
    console.log(`  -> ${nameMap2[i]}`);
  }
  await page3.close();

  // 4. 配图_水墨中国风.html - 2 illustration panels
  console.log('Screenshotting 水墨中国风...');
  const page4 = await context.newPage();
  await page4.setViewportSize({ width: 960, height: 800 });
  await page4.goto(`file://${DIR}/配图_水墨中国风.html`, { waitUntil: 'networkidle' });
  await page4.waitForTimeout(2000);
  const panels4 = await page4.$$('.illustration');
  const nameMap3 = ['配图-9.png', '配图-10.png'];
  for (let i = 0; i < panels4.length && i < 2; i++) {
    await panels4[i].screenshot({ path: path.join(DIR, nameMap3[i]) });
    console.log(`  -> ${nameMap3[i]}`);
  }
  await page4.close();

  await browser.close();
  console.log('All screenshots done!');
}

main().catch(e => { console.error(e); process.exit(1); });
