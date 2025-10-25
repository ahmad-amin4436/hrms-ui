module.exports = [
"[project]/.next-internal/server/app/payroll/payrollreport/page/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/src/app/payroll/payrollreport/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdfkit$2f$js$2f$pdfkit$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdfkit/js/pdfkit.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-rsc] (ecmascript)");
;
;
async function GET() {
    // --- Sample employee data ---
    const employeeData = {
        id: "EMP-102",
        name: "John Doe",
        department: "IT Department",
        designation: "Software Engineer",
        period: "September 2025",
        earnings: {
            "Basic Salary": 60000,
            "House Rent Allowance": 12000,
            "Medical Allowance": 5000,
            "Conveyance": 3000,
            "Bonus": 5000
        },
        deductions: {
            "Income Tax": 3000,
            "Provident Fund": 2000,
            "Health Insurance": 1000,
            "Loan Deduction": 1500
        }
    };
    // --- Create PDF ---
    const doc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdfkit$2f$js$2f$pdfkit$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]({
        margin: 50
    });
    const chunks = [];
    doc.on("data", (chunk)=>chunks.push(chunk));
    const streamEnd = new Promise((resolve)=>doc.on("end", resolve));
    // --- HEADER ---
    doc.fontSize(22).fillColor("#FF7A00").text("Greenfield Techhub Systems", {
        align: "center"
    }).moveDown(0.3);
    doc.fontSize(14).fillColor("black").text("Monthly Payroll Slip", {
        align: "center"
    }).moveDown(1);
    // --- EMPLOYEE DETAILS ---
    doc.fontSize(12).fillColor("black").text(`Employee Name: ${employeeData.name}`).text(`Employee ID: ${employeeData.id}`).text(`Department: ${employeeData.department}`).text(`Designation: ${employeeData.designation}`).text(`Pay Period: ${employeeData.period}`).moveDown(1);
    // --- EARNINGS ---
    doc.fontSize(14).fillColor("#FF7A00").text("Earnings", {
        underline: true
    }).fillColor("black").moveDown(0.5);
    const earnings = employeeData.earnings;
    Object.entries(earnings).forEach(([key, value])=>{
        doc.text(`${key}: Rs. ${value.toLocaleString()}`);
    });
    const totalEarnings = Object.values(earnings).reduce((a, b)=>a + b, 0);
    doc.moveDown(0.5).font("Helvetica-Bold").text(`Total Earnings: Rs. ${totalEarnings.toLocaleString()}`).moveDown(1).font("Helvetica").fillColor("black");
    // --- DEDUCTIONS ---
    doc.fontSize(14).fillColor("#FF7A00").text("Deductions", {
        underline: true
    }).fillColor("black").moveDown(0.5);
    const deductions = employeeData.deductions;
    Object.entries(deductions).forEach(([key, value])=>{
        doc.text(`${key}: Rs. ${value.toLocaleString()}`);
    });
    const totalDeductions = Object.values(deductions).reduce((a, b)=>a + b, 0);
    doc.moveDown(0.5).font("Helvetica-Bold").text(`Total Deductions: Rs. ${totalDeductions.toLocaleString()}`);
    // --- NET PAY ---
    const netPay = totalEarnings - totalDeductions;
    doc.moveDown(1.2).fontSize(16).fillColor("#008000").text(`Net Payable Salary: Rs. ${netPay.toLocaleString()}`, {
        underline: true
    });
    // --- FOOTER ---
    doc.moveDown(2);
    doc.fontSize(10).fillColor("gray").text("This is a computer-generated payslip and does not require a signature.", {
        align: "center"
    });
    doc.end();
    // Wait for PDF to finish streaming
    await streamEnd;
    const pdfBuffer = Buffer.concat(chunks);
    // --- Return PDF response ---
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NextResponse"](pdfBuffer, {
        status: 200,
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="payslip_${employeeData.id}.pdf"`
        }
    });
}
}),
"[project]/src/app/payroll/payrollreport/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/payroll/payrollreport/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e07a1b25._.js.map