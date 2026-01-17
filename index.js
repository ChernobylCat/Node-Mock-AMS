const { faker } = require('@faker-js/faker');
const { wbs } = require('./wbs_data');
const { location } = require('./location_data');
const fs = require('node:fs');
const { vendor_name } = require('./vendor_data');
const { person_name } = require('./person_data');
const { room } = require('./room_data');
const { category } = require('./category_data');

function writeToFile(data, fileName) {
    fs.writeFile(`./${fileName}.txt`, data, err => {
        if (err) {
            console.error(err);
        } else {
            console.log('file written successfully');
        }
    });
}

writeToFile('Some content!', 'fixed_asset');

function getRandomIntInclusive(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}


// Functions

function generateAssetSubNumber() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(getRandomIntInclusive(1, 100));
    }

    writeToFile(myArr.join('\n'), 'asset_sub_number');

    return myArr;
}

function generateAssetNumber() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(String(1000020000001 + i));
    }

    writeToFile(myArr.join('\n'), 'asset_number');

    return myArr;
}

function generateSapAssetNumberSapAssetSubNumber() {
    const myArr = []
    const myArr2 = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(getRandomIntInclusive(1, 100));
        myArr2.push(getRandomIntInclusive(1, 100));
    }

    writeToFile(myArr.join('\n'), 'sap_asset_number');
    writeToFile(myArr2.join('\n'), 'sap_asset_sub_number');

    return myArr;
}

function generateLocation() {
    const myArr = []
    const myLatitude = []
    const myLongitude = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(location[getRandomIntInclusive(0, location.length - 1)]);
        myLatitude.push(faker.location.latitude());
        myLongitude.push(faker.location.longitude());
    }

    writeToFile(myArr.join('\n'), 'location');
    writeToFile(myLatitude.join('\n'), 'latitude');
    writeToFile(myLongitude.join('\n'), 'longitude');

    return myArr;
}

function generateAssetClass() {
    const myArr = []
    const myAssetClass = [
        "Building",
        "Computer Equipment",
        "Facilities and Installations",
        "Furniture and Fixtures",
        "Machinery and Equipment",
        "Class A",
        "Class B",
        "Class C",
        "Class D",
        "Class E",
    ]

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(myAssetClass[getRandomIntInclusive(0, myAssetClass.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'asset_class');

    return myArr;
}

function generateSerialNumber() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push("SN-" + getRandomIntInclusive(1, 9999));
    }

    writeToFile(myArr.join('\n'), 'serial_number');

    return myArr;
}

function generateDescription() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(faker.commerce.productName());
    }

    writeToFile(myArr.join('\n'), 'description');

    return myArr;
}

function generateQty() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(getRandomIntInclusive(1, 100));
    }

    writeToFile(myArr.join('\n'), 'qty');

    return myArr;
}

function generateDepartment() {
    const myArr = []
    const myDepartment = [
        "Building",
        "Computer Equipment",
        "Facilities And Installations",
        "Furniture And Fixtures",
        "Machinery And Equipment Department",
        "Finance",
        "Information Technology",
        "Safety",
        "Sustainability",
    ]

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(myDepartment[getRandomIntInclusive(0, myDepartment.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'department');

    return myArr;
}

function generateUomBum() {
    const myArr = []
    const myUnit = [
        "Piece",
        "Pack",
        "Box",
        "Dozen",
        "Gross",
        "Set",
    ]

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(myUnit[getRandomIntInclusive(0, myUnit.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'uom_bum');

    return myArr;
}

function generateCondition() {
    const myArr = []
    const myCondition = [
        "Good",
        "Bad",
    ]

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(myCondition[getRandomIntInclusive(0, myCondition.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'condition');

    return myArr;
}

function generatePerson() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(person_name[getRandomIntInclusive(0, person_name.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'person');

    return myArr;
}

function generatePoNumberContractNumberBastNumber() {
    const poNumber = []
    const contractNumber = []
    const bastNumber = []

    for (let i = 0; i < wbs.length; i++) {
        poNumber.push("PO-" + getRandomIntInclusive(1, 9999));
        contractNumber.push("CON-" + getRandomIntInclusive(1, 9999));
        bastNumber.push("BAST-" + getRandomIntInclusive(1, 9999));
    }

    writeToFile(poNumber.join('\n'), 'po_number');
    writeToFile(contractNumber.join('\n'), 'contract_number');
    writeToFile(bastNumber.join('\n'), 'bast_number');

    return poNumber, contractNumber, bastNumber;
}

function generateVendorNameVendorCode() {
    const vendorName = []
    const vendorCode = []

    for (let i = 0; i < wbs.length; i++) {
        vendorName.push(vendor_name[getRandomIntInclusive(0, vendor_name.length - 1)]);
        vendorCode.push("V-" + getRandomIntInclusive(1, 9999));
    }

    writeToFile(vendorName.join('\n'), 'vendor_name');
    writeToFile(vendorCode.join('\n'), 'vendor_code');

    return vendorName, vendorCode;
}

function generate_UsefulLife_UsefulLifePeriod_MaintenancePeriodValue_MaintenanceSpecificDate_AcquisitionDate_DepreciationCalculationStartDate() {
    const usefulLife = []
    const usefulLifePeriod = []
    const maintenancePeriodValue = []
    const maintenanceSpecificDate = []
    const acquisitionDate = []
    const depreciationCalculationStartDate = []

    for (let i = 0; i < wbs.length; i++) {
        usefulLife.push(getRandomIntInclusive(1, 25));
        usefulLifePeriod.push(getRandomIntInclusive(1, 12));
        maintenancePeriodValue.push(getRandomIntInclusive(1, 12));
        maintenanceSpecificDate.push(getRandomIntInclusive(1, 31));
        acquisitionDate.push(String(getRandomIntInclusive(2020, 2030)) + '-' + String(getRandomIntInclusive(1, 12)) + '-' + String(getRandomIntInclusive(1, 31)));
        depreciationCalculationStartDate.push(String(getRandomIntInclusive(2020, 2030)) + '-' + String(getRandomIntInclusive(1, 12)) + '-' + String(getRandomIntInclusive(1, 31)));
    }

    writeToFile(usefulLife.join('\n'), 'useful_life');
    writeToFile(usefulLifePeriod.join('\n'), 'useful_life_period');
    writeToFile(maintenancePeriodValue.join('\n'), 'maintenance_period_value');
    writeToFile(maintenanceSpecificDate.join('\n'), 'maintenance_specific_date');
    writeToFile(acquisitionDate.join('\n'), 'acquisition_date');
    writeToFile(depreciationCalculationStartDate.join('\n'), 'depreciation_calculation_start_date');

    return usefulLife, usefulLifePeriod, maintenancePeriodValue, maintenanceSpecificDate, acquisitionDate, depreciationCalculationStartDate;
}

function generateAssetRoom() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(room[getRandomIntInclusive(0, room.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'asset_room');

    return myArr;
}

function generateAssetProjectNumber() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(`AP${getRandomIntInclusive(2020, 2030)}${getRandomIntInclusive(1, 12)}${getRandomIntInclusive(1, 31)}${getRandomIntInclusive(1, 9999)}`);
    }

    writeToFile(myArr.join('\n'), 'asset_project_number');

    return myArr;
}

function generate_Currency_AcquisitionValue_SalvageValue() {
    const currency = []
    const acquisitionValue = []
    const salvageValue = []

    for (let i = 0; i < wbs.length; i++) {
        currency.push(faker.finance.currencyCode());
        acquisitionValue.push(faker.finance.amount({
            min: 1000,
            max: 1000000,
            dec: 0,
        }));
        salvageValue.push(faker.finance.amount({
            min: 1000,
            max: 1000000,
            dec: 0,
        }));
    }

    writeToFile(currency.join('\n'), 'currency');
    writeToFile(acquisitionValue.join('\n'), 'acquisition_value');
    writeToFile(salvageValue.join('\n'), 'salvage_value');

    return currency, acquisitionValue, salvageValue;
}

function generateAssetCategory() {
    const myArr = []

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(category[getRandomIntInclusive(0, category.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'asset_category');

    return myArr;
}

function generateCompany() {
    const myArr = []
    const company = [
        "STM",
        "STG",
        "VALE",
    ]

    for (let i = 0; i < wbs.length; i++) {
        myArr.push(company[getRandomIntInclusive(0, company.length - 1)]);
    }

    writeToFile(myArr.join('\n'), 'company');

    return myArr;
}


generateCompany()
// generateAssetCategory()
// generateAssetRoom()
// generateAssetNumber();
// generateLocation();
// generateDepartment();
// generateSerialNumber();
// generate_Currency_AcquisitionValue_SalvageValue();
// generate_UsefulLife_UsefulLifePeriod_MaintenancePeriodValue_MaintenanceSpecificDate_AcquisitionDate_DepreciationCalculationStartDate();
// generateAssetProjectNumber();
// generateVendorNameVendorCode();
// generatePerson();
// generatePoNumberContractNumberBastNumber();
// generateUomBum();
// generateCondition();
// generateAssetClass();
// generateDescription();
// generateQty();
// generateAssetSubNumber();
// generateSapAssetNumberSapAssetSubNumber()
