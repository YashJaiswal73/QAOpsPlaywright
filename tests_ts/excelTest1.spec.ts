const ExcelJs = require('exceljs');
const fs = require('node:fs/promises');
const path = require('node:path');
import {test, expect} from '@playwright/test'

async function writeExcel(searchText:any, replaceText:string, change:{rowChange:number, colChange:number}, filePath:string) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(workSheet, searchText);
    const cell = workSheet.getCell(output.row + change.rowChange, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(workSheet:any, searchText:string) {
    let output = { row: -1, column: -1 };
    await workSheet.eachRow((row:any, rowNumber:any) => {
        row.eachCell((cell:any, colNumber:any) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })
    })
    return output;
}

test('Excel Download & Upload',async ({page})=>{
    const searchText = 'Mango';
    const replacedText = '777';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();
    const download = await downloadPromise;
    const downloadDirectory = path.join(process.cwd(), 'downloads');
    await fs.mkdir(downloadDirectory, { recursive: true });
    await download.saveAs(path.join(downloadDirectory, download.suggestedFilename()));
    writeExcel(searchText, replacedText, { rowChange: 0, colChange: 2 }, "downloads/download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("downloads/download.xlsx");
    const getTextLocator = await page.getByText(searchText);
    const desiredRow = await page.getByRole('row').filter({has:getTextLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(replacedText);
})