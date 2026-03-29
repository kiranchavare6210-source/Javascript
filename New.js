const {Builder, Browser, until, By}= require('selenium-webdriver');
  
async function DebugElement() {

    let driver = await new Builder().forBrowser(Browser.CHROME).build();

     try{
        await driver.get('http://www.example.com/form-with-submit');
        await driver.manage().window().maximize();
        let SubmitButton = await driver.wait(until.elementLocated(By.xpath("//button[text()='submit']")),10000);
        await driver.wait(until.elementIsVisible(SubmitButton),1000);
        await driver.wait(until.elementIsEnabled(SubmitButton),1000);
        await SubmitButton.click();
        console.log("SubmitButton Clicked Successfully");
        }
        catch(error)
          {
            console.log("error occured");
          }
          finally
          {
            await driver.quit();
          }
        }
        
          DebugElement();
        
     
    
