(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Production types for School ID Card System
__turbopack_context__.s([
    "ROLES",
    ()=>ROLES
]);
const ROLES = {
    ADMIN: 1,
    PARENT: 2,
    PARTNER: 3
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/auth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Auth utilities
__turbopack_context__.s([
    "clearAuthData",
    ()=>clearAuthData,
    "getAuthData",
    ()=>getAuthData,
    "getRedirectPath",
    ()=>getRedirectPath,
    "getRoleFromId",
    ()=>getRoleFromId,
    "getRoleIdFromName",
    ()=>getRoleIdFromName,
    "isAuthenticated",
    ()=>isAuthenticated,
    "saveAuthData",
    ()=>saveAuthData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/types.ts [app-client] (ecmascript)");
;
function getRoleFromId(roleId) {
    switch(roleId){
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].ADMIN:
            return "admin";
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARENT:
            return "parent";
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARTNER:
            return "partner";
        default:
            return "parent";
    }
}
function getRoleIdFromName(roleName) {
    switch(roleName.toLowerCase()){
        case "admin":
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].ADMIN;
        case "parent":
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARENT;
        case "partner":
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARTNER;
        default:
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARENT;
    }
}
function getRedirectPath(roleId) {
    switch(roleId){
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].ADMIN:
            return "/admin/dashboard";
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARENT:
            return "/parent/dashboard";
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].PARTNER:
            return "/partner/dashboard";
        default:
            return "/login";
    }
}
function saveAuthData(user, token) {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem("authToken", token);
        localStorage.setItem("user", JSON.stringify(user));
    }
}
function getAuthData() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const token = localStorage.getItem("authToken");
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    return {
        user,
        token
    };
}
function clearAuthData() {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
    }
}
function isAuthenticated() {
    const { token } = getAuthData();
    return !!token;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/logo2.0f536397.jpeg");}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg.mjs { IMAGE => \"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)\" } [app-client] (structured image object with data url, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 227,
    height: 196,
    blurWidth: 8,
    blurHeight: 7,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAHAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDpTe+KP+EiDeVB5PnbT838OcevpXLhrzk3J7bnRXq8tNQSP//Z"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/building-2.js [app-client] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/book-open.js [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/printer.js [app-client] (ecmascript) <export default as Printer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/auth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg.mjs { IMAGE => "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)'); // adjust the path if needed
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/image.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function Sidebar({ role }) {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleLogout = ()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuthData"])();
        router.push("/login");
    };
    const adminLinks = [
        {
            href: "/admin/dashboard",
            label: "Dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
        },
        {
            href: "/admin/students",
            label: "Manage Students",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        },
        {
            href: "/admin/print",
            label: "Print ID Cards",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"]
        },
        {
            href: "/admin/export",
            label: "Export Data",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"]
        },
        {
            href: "/admin/school",
            label: "School Settings",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"]
        },
        {
            href: "/admin/classes",
            label: "Manage Classes",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"]
        }
    ];
    const parentLinks = [
        {
            href: "/parent/dashboard",
            label: "Dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
        },
        {
            href: "/parent/add-student",
            label: "Add Student",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"]
        }
    ];
    const partnerLinks = [
        {
            href: "/partner/dashboard",
            label: "Dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
        },
        {
            href: "/partner/students",
            label: "View Students",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"]
        }
    ];
    const roleLinks = {
        admin: adminLinks,
        parent: parentLinks,
        partner: partnerLinks
    };
    const links = roleLinks[role];
    const roleColors = {
        admin: "from-primary to-primary/80",
        parent: "from-accent to-accent/80",
        partner: "from-green-600 to-green-500"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "w-64 bg-card border-r border-border h-screen overflow-y-auto flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-20 h-20 flex items-center justify-center mb-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                            alt: "Logo",
                            width: 100,
                            height: 100,
                            className: "object-contain rounded-xl border-2 border-gray-300"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-bold text-lg text-foreground",
                                children: "IDS ID SMART TECH"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground",
                                children: "ID Card Management"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "px-4 space-y-1 flex-1",
                children: links.map((link)=>{
                    const Icon = link.icon;
                    const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: link.href,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200", isActive ? `bg-gradient-to-r ${roleColors[role]} text-white shadow-md` : "text-muted-foreground hover:bg-muted hover:text-foreground"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this),
                            link.label
                        ]
                    }, link.href, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 96,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-t border-border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleLogout,
                    className: "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive w-full transition-colors",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this),
                        "Logout"
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_s(Sidebar, "0h+B63IiVHeDT9bDhB3JTwv8ebY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=3d860_Prashant%20Coding_Project%20ID%20CARD_Project%20ID%20CARD_School%20Id%20card%20UI_0dd5e203._.js.map