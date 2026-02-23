// step 2: create an array
const employee = [
    {name: "Chelsea Muthe", hourlyRate: 17, hoursWorked: 35},
    {name: "Isai Torres", hourlyRate: 15.50, hoursWorked: 30},
    {name: "Madilyn Johnson", hourlyRate: 17.50, hoursWorked: 40},
    {name: "Ashley Garcia", hourlyRate: 16, hoursWorked: 40},
];
// step 3: write a function
function calculateBasePay(rate , hours) {
    let regularHours = hours <= 40;
    return rate * regularHours;
}
// step 4: overtime rate
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        return (hours - 40) * rate * 1.5;
    }
    return 0;
}
// step 5: calculate taxes and net pay
function calculateTaxes(grossPay) {
    const taxRate = 0.15;
    const taxAmount = grossPay * taxRate;
    return taxAmount;
}
// step 6: process payroll
function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;
    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}

// step 7: loop through employee array
for (let i = 0; i < employee.length; i++) {
    let payrollReport = processPayroll(employee[i]);
    console.log("Payroll Report", payrollReport)
}
