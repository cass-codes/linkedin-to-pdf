import express from 'express';
import cors from 'cors';
import puppeteer from 'puppeteer';
import { Browser, Page } from "puppeteer";
// import { PuppeteerExtra } from "puppeteer-extra";
// import StealthPlugin from "puppeteer-extra-plugin-stealth";

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
}))

app.get("/api/linkedIn", async (req, res, next) => {
  console.log('made it', req.query)
  const { url } = req.query;
  console.log(url)
  if (url && typeof url === "string") {
    await processTheURLToResume(url);
  }
  // Lol fix this
  res.send({ perfect: "Hello" });
})


export async function processTheURLToResume(linkedInURL: string) {
  let browser: Browser;
  try {
    // const puppeteer: PuppeteerExtra = new PuppeteerExtra();
    // const stealthPlugin = StealthPlugin;
    // puppeteer.use(stealthPlugin());

    // const launchOptions: LaunchOptions = {
    //   // headless: true,
    //   // executablePath: puppeteer.executablePath(),
    //   // args: [
    //   //   "--no-sandbox",
    //   //   "--disable-setuid-sandbox",
    //   //   "--disable-dev-shm-usage",
    //   //   "--disable-gpu",
    //   //   "--single-process",
    //   // ],
    // };

    console.log("1");
    browser = await puppeteer.launch({ headless: false });
    console.log("2");
    const page: Page = await browser.newPage();
    console.log("3");
    await page.goto(linkedInURL, { waitUntil: 'networkidle0' });
    console.log("4");

    await page.locator("input").filter((input) => input.id === "email-or-phone").click();

    console.log("5");
    // await page.type("", "")
    // console.log("6");
    // console.log(await page.content());
    // console.log("1");
    await browser.close();

  } catch (error) {
    console.error("There was an issue accessing this url", error);
  }
}

const run = () => {
  app.listen(4000);
  console.log('server listening on 4000')
}

run();