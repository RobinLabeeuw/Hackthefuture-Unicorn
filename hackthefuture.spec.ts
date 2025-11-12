import { test, expect } from '@playwright/test';
import { exit } from 'process';

test('start game', async ({ page }) => {
    await page.goto('https://hackthefuture.bignited.be');

    await page.getByRole('button', { name: 'Start' }).click();

    //character select

    await page.locator('#female').click();

    await page.getByRole('button', { name: 'Yes' }).click();

    await page.getByPlaceholder('Enter your name').fill('Yosra');
    await page.getByPlaceholder('Enter your age').fill('24');
    await page.getByRole('combobox').selectOption('Belgium');
    
    await page.getByRole('button', { name: 'Start Game' }).click();

    //office
    await page.locator('#letters').click();

    await page.getByText('×').click();

    await expect(page.getByText('Hmm, A crystal? what does it')).toBeVisible();
    await expect(page.getByText('Hmm, A crystal? what does it')).toBeHidden();

    await expect(page.locator('#crystal').first()).toHaveCSS('opacity', '1');
    await page.locator('#crystal').first().click();
    

    await page.locator('#image-crystal').click();


    //drop submarine

    const value0 =  await page.locator('#randomValue-0').textContent() || "0";
    const value1 =  await page.locator('#randomValue-1').textContent() || "0";
    const value2 =  await page.locator('#randomValue-2').textContent() || "0";
    const value3 =  await page.locator('#randomValue-3').textContent() || "0";
    const value4 =  await page.locator('#randomValue-4').textContent() || "0";

    if(parseInt(value0) == 0){
        await page.locator('#switch-0').click();
        await page.locator('#switch-0').click();
    }
    else{
        await page.locator('#switch-0').click();
    }

    if(parseInt(value1) == 0){
        await page.locator('#switch-1').click();
        await page.locator('#switch-1').click();
    }
    else{
        await page.locator('#switch-1').click();
    }

    if(parseInt(value2) == 0){
        await page.locator('#switch-2').click();
        await page.locator('#switch-2').click();
    }
    else{
        await page.locator('#switch-2').click();
    }

    if(parseInt(value3) == 0){
        await page.locator('#switch-3').click();
        await page.locator('#switch-3').click();
    }
    else{
        await page.locator('#switch-3').click();
    }

    if(parseInt(value4) == 0){
        await page.locator('#switch-4').click();
        await page.locator('#switch-4').click();
    }
    else{
        await page.locator('#switch-4').click();
    }

    await page.getByRole('button', { name: 'DROP' }).click();

    await page.locator('#submarine').click();

    const arrow = await page.locator('.arrow').getAttribute('src');
    const arrowSliced = arrow?.slice(17, 30);
    const arrowDirection = arrowSliced?.slice(0, -4);
    await page.keyboard.press(`Arrow${arrowDirection!.charAt(0).toUpperCase()}${arrowDirection!.slice(1)}`);

    let bla = true;

    do{
        if(bla){
        const arrow = await page.locator('.arrow').getAttribute('src');
        const arrowSliced = arrow?.slice(17, 30);
        const arrowDirection = arrowSliced?.slice(0, -4);
        await page.keyboard.press(`Arrow${arrowDirection!.charAt(0).toUpperCase()}${arrowDirection!.slice(1)}`);
        }

        await expect(page.locator('#instruction')).toHaveCSS('display', 'none');
        bla = await page.locator('#instruction').isHidden();
        await expect(page.locator('#instruction')).toHaveCSS('display', 'block');

        if(await page.locator('.arrow').isHidden()){
            bla = false
        }
    }while(bla == true);

    await page.waitForSelector('.square');
    await page.locator('.square').dblclick();

    await page.locator('#square-0').hover();
    const square0 = await page.locator('#square-0').getAttribute('class');

    if(square0 == "square active"){
        page.locator('#square-0').dblclick();
        page.locator('#square-0').dblclick();
        page.locator('#square-0').dblclick();
    }
    else{
        exit
    }

    await page.locator('#square-1').hover();
    const square1 = await page.locator('#square-1').getAttribute('class');

    if(square1 == "square active"){
        page.locator('#square-1').dblclick();
        page.locator('#square-1').dblclick();
        page.locator('#square-1').dblclick();
    }
    else{
        exit
    }

    await page.locator('#square-2').hover();
    const square2 = await page.locator('#square-2').getAttribute('class');

    if(square2 == "square active"){
        page.locator('#square-2').dblclick();
        page.locator('#square-2').dblclick();
        page.locator('#square-2').dblclick();
    }
    else{
        exit
    }

    await page.locator('#square-3').hover();
    const square3 = await page.locator('#square-3').getAttribute('class');

    if(square3 == "square active"){
        page.locator('#square-3').dblclick();
        page.locator('#square-3').dblclick();
        page.locator('#square-3').dblclick();
    }
    else{
        exit;
    }
   
});
