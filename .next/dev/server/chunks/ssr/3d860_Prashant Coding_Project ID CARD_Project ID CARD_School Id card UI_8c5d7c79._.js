module.exports = [
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// lib/api.ts
__turbopack_context__.s([
    "BASE_URL",
    ()=>BASE_URL,
    "getAcademicYears",
    ()=>getAcademicYears,
    "getAcceptedStudentsForPrint",
    ()=>getAcceptedStudentsForPrint,
    "getClasses",
    ()=>getClasses,
    "getDivisions",
    ()=>getDivisions,
    "getSchools",
    ()=>getSchools,
    "getStudentApplications",
    ()=>getStudentApplications,
    "getStudents",
    ()=>getStudents
]);
const BASE_URL = "https://localhost:7135/api";
const getSchools = async ()=>{
    const res = await fetch(`${BASE_URL}/School/list`);
    if (!res.ok) throw new Error("Failed to fetch schools");
    return res.json();
};
const getAcademicYears = async (schoolId)=>{
    const res = await fetch(`${BASE_URL}/School/academicyear/${schoolId}`);
    if (!res.ok) throw new Error("Failed to fetch academic years");
    return res.json();
};
const getClasses = async (schoolId)=>{
    const res = await fetch(`${BASE_URL}/ClassDivision/getclasses?schoolId=${schoolId}`);
    if (!res.ok) throw new Error("Failed to fetch classes");
    return res.json();
};
const getDivisions = async (classId)=>{
    const res = await fetch(`${BASE_URL}/ClassDivision/getdivisions?classId=${classId}`);
    if (!res.ok) throw new Error("Failed to fetch divisions");
    return res.json();
};
const getStudents = async ()=>{
    const res = await fetch(`${BASE_URL}/Student/getall`);
    if (!res.ok) throw new Error("Failed to fetch students");
    return res.json();
};
const getStudentApplications = async (studentId)=>{
    const res = await fetch(`${BASE_URL}/Student/applications/student/${studentId}`);
    if (!res.ok) throw new Error("Failed to fetch student applications");
    return res.json();
};
const getAcceptedStudentsForPrint = async ()=>{
    const students = await getStudents();
    const acceptedStudents = [];
    for (const student of students){
        if (!student.studentId) continue;
        try {
            const applications = await getStudentApplications(student.studentId);
            if (!applications || applications.length === 0) continue;
            // Get latest application by createdOn
            const latestApplication = applications.sort((a, b)=>new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime())[0];
            if (latestApplication.status === "accept") {
                acceptedStudents.push({
                    ...student,
                    applicationStatus: "accept",
                    applicationDate: latestApplication.createdOn
                });
            }
        } catch (error) {
            console.error("Error fetching application for student:", student.studentId, error);
        }
    }
    return acceptedStudents;
};
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/checkbox.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checkbox",
    ()=>Checkbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$checkbox$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-checkbox/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Checkbox({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$checkbox$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "checkbox",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$checkbox$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Indicator"], {
            "data-slot": "checkbox-indicator",
            className: "flex items-center justify-center text-current transition-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                className: "size-3.5"
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/checkbox.tsx",
                lineNumber: 26,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/checkbox.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/checkbox.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectScrollDownButton",
    ()=>SelectScrollDownButton,
    "SelectScrollUpButton",
    ()=>SelectScrollUpButton,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-select/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDownIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUpIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Select({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "select",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
function SelectGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "select-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
function SelectValue({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Value"], {
        "data-slot": "select-value",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
function SelectTrigger({ className, size = 'default', children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "select-trigger",
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
                    className: "size-4 opacity-50"
                }, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function SelectContent({ className, children, position = 'popper', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "select-content",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md', position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1', className),
            position: position,
            ...props,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Viewport"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('p-1', position === 'popper' && 'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1'),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
function SelectLabel({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "select-label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground px-2 py-1.5 text-xs', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
function SelectItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "select-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemText"], {
                children: children
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
function SelectSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "select-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-border pointer-events-none -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 130,
        columnNumber: 5
    }, this);
}
function SelectScrollUpButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollUpButton"], {
        "data-slot": "select-scroll-up-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__["ChevronUpIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
            lineNumber: 151,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
function SelectScrollDownButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollDownButton"], {
        "data-slot": "select-scroll-down-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
            lineNumber: 169,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx",
        lineNumber: 161,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminPrintIDCards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/checkbox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/select.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function AdminPrintIDCards() {
    const [schools, setSchools] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [academicYears, setAcademicYears] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [classes, setClasses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [divisions, setDivisions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [students, setStudents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [filteredStudents, setFilteredStudents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [schoolId, setSchoolId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [academicYearId, setAcademicYearId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [classId, setClassId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [divisionId, setDivisionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedIds, setSelectedIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    // ---------------- LOAD SCHOOL ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSchools"])().then(setSchools);
    }, []);
    // ---------------- ACADEMIC YEAR ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (schoolId) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAcademicYears"])(schoolId).then(setAcademicYears);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getClasses"])(schoolId).then(setClasses);
        }
    }, [
        schoolId
    ]);
    // ---------------- DIVISIONS ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (classId) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDivisions"])(classId).then(setDivisions);
        }
    }, [
        classId
    ]);
    // ---------------- STUDENTS (PENDING ONLY) ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        async function loadStudents() {
            const all = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStudents"])();
            const withStatus = await Promise.all(all.map(async (s)=>{
                const apps = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStudentApplications"])(s.studentId);
                const latest = apps?.[apps.length - 1];
                if (!latest || latest.status !== "pending") return null;
                return {
                    ...s,
                    status: "Pending"
                };
            }));
            setStudents(withStatus.filter(Boolean));
        }
        loadStudents();
    }, []);
    // ---------------- FILTER + SEARCH ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let data = [
            ...students
        ];
        if (classId) data = data.filter((s)=>s.classId === classId);
        if (divisionId) data = data.filter((s)=>s.divisionId === divisionId);
        if (search) {
            data = data.filter((s)=>s.fullName.toLowerCase().includes(search.toLowerCase()) || s.rollNo?.toString().includes(search));
        }
        setFilteredStudents(data);
    }, [
        students,
        classId,
        divisionId,
        search
    ]);
    const toggleSelect = (id)=>{
        setSelectedIds((prev)=>prev.includes(id) ? prev.filter((x)=>x !== id) : [
                ...prev,
                id
            ]);
    };
    // ---------------- PRINT ----------------
    const handlePrint = ()=>{
        const selected = filteredStudents.filter((s)=>selectedIds.includes(s.studentId));
        if (!selected.length) return;
        const win = window.open("", "_blank");
        if (!win) return;
        win.document.write(`
      <html>
      <head>
        <title>ID Cards</title>
        <style>
          body{font-family:Arial;padding:20px}
          .card{width:240px;border:1px solid #ccc;padding:10px;margin:10px;display:inline-block}
          img{width:80px;height:100px;object-fit:cover}
        </style>
      </head>
      <body>
        ${selected.map((s)=>`
          <div class="card">
            <img src="${s.photoBase64 || "/placeholder.svg"}" />
            <h4>${s.fullName}</h4>
            <p>Roll: ${s.rollNo}</p>
            <p>Class: ${s.className}-${s.divisionName}</p>
            <p>Status: Pending</p>
          </div>`).join("")}
        <script>window.print()</script>
      </body>
      </html>
    `);
        win.document.close();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4 p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-xl font-bold",
                children: "Admin – Print Pending ID Cards"
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-5 gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                        onValueChange: (v)=>setSchoolId(+v),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                    placeholder: "School"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                    lineNumber: 154,
                                    columnNumber: 26
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                children: schools.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                        value: s.schoolId.toString(),
                                        children: s.schoolName
                                    }, s.schoolId, false, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 157,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 155,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 153,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                        onValueChange: (v)=>setAcademicYearId(+v),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                    placeholder: "Academic Year"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                    lineNumber: 165,
                                    columnNumber: 26
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                children: academicYears.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                        value: a.academicYearId.toString(),
                                        children: a.academicYear
                                    }, a.academicYearId, false, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                        onValueChange: (v)=>setClassId(+v),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                    placeholder: "Class"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                    lineNumber: 176,
                                    columnNumber: 26
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                children: classes.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                        value: c.classId.toString(),
                                        children: c.className
                                    }, c.classId, false, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                        onValueChange: (v)=>setDivisionId(+v),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                    placeholder: "Division"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                    lineNumber: 187,
                                    columnNumber: 26
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                children: divisions.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                        value: d.divisionId.toString(),
                                        children: d.divisionName
                                    }, d.divisionId, false, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                        placeholder: "Search name / roll",
                        value: search,
                        onChange: (e)=>setSearch(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border rounded p-3 max-h-96 overflow-y-auto",
                children: filteredStudents.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-3 p-2 border-b",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Checkbox"], {
                                checked: selectedIds.includes(s.studentId),
                                onCheckedChange: ()=>toggleSelect(s.studentId)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-medium",
                                        children: s.fullName
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 216,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: [
                                            s.className,
                                            "-",
                                            s.divisionName,
                                            " | Roll ",
                                            s.rollNo
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                        lineNumber: 217,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                                lineNumber: 215,
                                columnNumber: 13
                            }, this)
                        ]
                    }, s.studentId, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                        lineNumber: 207,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                onClick: handlePrint,
                disabled: !selectedIds.length,
                children: "Print Selected ID Cards"
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/print/page.tsx",
        lineNumber: 148,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=3d860_Prashant%20Coding_Project%20ID%20CARD_Project%20ID%20CARD_School%20Id%20card%20UI_8c5d7c79._.js.map