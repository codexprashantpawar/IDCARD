(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
    PARTNER: 3,
    SCHOOL: 4
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/auth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// // Auth utilities
// import { ROLES, type RoleId, type User } from "./types"
// export function getRoleFromId(roleId: RoleId): string {
//   switch (roleId) {
//     case ROLES.ADMIN:
//       return "admin"
//     case ROLES.PARENT:
//       return "parent"
//     case ROLES.PARTNER:
//       return "partner"
//     default:
//       return "parent"
//   }
// }
// export function getRoleIdFromName(roleName: string): RoleId {
//   switch (roleName.toLowerCase()) {
//     case "admin":
//       return ROLES.ADMIN
//     case "parent":
//       return ROLES.PARENT
//     case "partner":
//       return ROLES.PARTNER
//     default:
//       return ROLES.PARENT
//   }
// }
// export function getRedirectPath(roleId: RoleId): string {
//   switch (roleId) {
//     case ROLES.ADMIN:
//       return "/admin/dashboard"
//     case ROLES.PARENT:
//       return "/parent/dashboard"
//     case ROLES.PARTNER:
//       return "/partner/dashboard"
//     default:
//       return "/login"
//   }
// }
// export function saveAuthData(user: User, token: string): void {
//   if (typeof window !== "undefined") {
//     localStorage.setItem("authToken", token)
//     localStorage.setItem("user", JSON.stringify(user))
//   }
// }
// export function getAuthData(): { user: User | null; token: string | null } {
//   if (typeof window === "undefined") {
//     return { user: null, token: null }
//   }
//   const token = localStorage.getItem("authToken")
//   const userStr = localStorage.getItem("user")
//   const user = userStr ? JSON.parse(userStr) : null
//   return { user, token }
// }
// export function clearAuthData(): void {
//   if (typeof window !== "undefined") {
//     localStorage.removeItem("authToken")
//     localStorage.removeItem("user")
//   }
// }
// export function isAuthenticated(): boolean {
//   const { token } = getAuthData()
//   return !!token
// }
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
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].SCHOOL:
            return "school";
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
        case "school":
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].SCHOOL;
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
        case __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLES"].SCHOOL:
            return "/school/dashboard";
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
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { cn } from "@/lib/utils";
// import {
//   BarChart3,
//   Users,
//   Download,
//   GraduationCap,
//   Building2,
//   Layers,
//   BookOpen,
//   Printer,
//   LogOut,
// } from "lucide-react";
// import { clearAuthData } from "@/lib/auth";
// import { useRouter } from "next/navigation";
// import LogoImage from "@/asset/logo2.jpeg"; // adjust the path if needed
// import Image from "next/image";
// interface SidebarProps {
//   role: "admin" | "parent" | "partner";
// }
// export function Sidebar({ role }: SidebarProps) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const handleLogout = () => {
//     clearAuthData();
//     router.push("/login");
//   };
//   const adminLinks = [
//     { href: "/admin/dashboard", label: "Dashboard", icon: BarChart3 },
//     { href: "/admin/students", label: "Manage Students", icon: Users },
//     { href: "/admin/print", label: "Print ID Cards", icon: Printer },
//     { href: "/admin/export", label: "Export Data", icon: Download },
//     { href: "/admin/school", label: "School Settings", icon: Building2 },
//     { href: "/admin/classes", label: "Manage Classes", icon: Layers },
//   ];
//   const parentLinks = [
//     { href: "/parent/dashboard", label: "Dashboard", icon: BarChart3 },
//     { href: "/parent/add-student", label: "Add Student", icon: GraduationCap },
//   ];
//   const partnerLinks = [
//     { href: "/partner/dashboard", label: "Dashboard", icon: BarChart3 },
//     { href: "/partner/students", label: "View Students", icon: BookOpen },
//   ];
//   const roleLinks: Record<string, typeof adminLinks> = {
//     admin: adminLinks,
//     parent: parentLinks,
//     partner: partnerLinks,
//   };
//   const links = roleLinks[role];
//   const roleColors: Record<string, string> = {
//     admin: "from-primary to-primary/80",
//     parent: "from-accent to-accent/80",
//     partner: "from-green-600 to-green-500",
//   };
//   return (
//     <aside className="w-64 bg-card border-r border-border h-screen overflow-y-auto flex flex-col">
//       <div className="p-6">
//         <div className="w-20 h-20 flex items-center justify-center mb-3">
//           <Image
//             src={LogoImage}
//             alt="Logo"
//             width={100}
//             height={100}
//             className="object-contain rounded-xl border-2 border-gray-300"
//           />
//         </div>
//         <div className="space-y-1">
//           <h2 className="font-bold text-lg text-foreground">
//             IDS ID SMART TECH
//           </h2>
//           <p className="text-xs text-muted-foreground">ID Card Management</p>
//         </div>
//       </div>
//       <nav className="px-4 space-y-1 flex-1">
//         {links.map((link) => {
//           const Icon = link.icon;
//           const isActive =
//             pathname === link.href || pathname.startsWith(link.href + "/");
//           return (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={cn(
//                 "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
//                 isActive
//                   ? `bg-linear-to-r ${roleColors[role]} text-white shadow-md`
//                   : "text-muted-foreground hover:bg-muted hover:text-foreground"
//               )}>
//               <Icon className="w-4 h-4" />
//               {link.label}
//             </Link>
//           );
//         })}
//       </nav>
//       <div className="p-4 border-t border-border">
//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive w-full transition-colors">
//           <LogOut className="w-4 h-4" />
//           Logout
//         </button>
//       </div>
//     </aside>
//   );
// }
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
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg.mjs { IMAGE => "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/auth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
function Sidebar() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [role, setRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("admin");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sidebar.useEffect": ()=>{
            const authUser = localStorage.getItem("authUser");
            if (authUser) {
                const user = JSON.parse(authUser);
                switch(user.roleId){
                    case 1:
                        setRole("admin");
                        break;
                    case 2:
                        setRole("parent");
                        break;
                    case 3:
                        setRole("partner");
                        break;
                    case 4:
                        setRole("school");
                        break;
                    default:
                        setRole("admin");
                }
            }
        }
    }["Sidebar.useEffect"], []);
    const handleLogout = ()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuthData"])();
        localStorage.removeItem("authUser");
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
    const schoolLinks = [
        {
            href: "/school/dashboard",
            label: "Dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
        },
        {
            href: "/school/students",
            label: "Manage Students",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        },
        {
            href: "/school/print",
            label: "Print ID Cards",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"]
        },
        {
            href: "/school/export",
            label: "Export Data",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"]
        },
        {
            href: "/school/school",
            label: "School Settings",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"]
        },
        {
            href: "/school/classes",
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
        school: schoolLinks,
        parent: parentLinks,
        partner: partnerLinks
    };
    const links = roleLinks[role];
    const roleColors = {
        admin: "from-primary to-primary/80",
        school: "from-blue-600 to-blue-500",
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
                            lineNumber: 229,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 228,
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
                                lineNumber: 238,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground",
                                children: "ID Card Management"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                                lineNumber: 241,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "px-4 space-y-1 flex-1",
                children: links.map((link)=>{
                    const Icon = link.icon;
                    const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: link.href,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200", isActive ? `bg-linear-to-r ${roleColors[role]} text-white shadow-md` : "text-muted-foreground hover:bg-muted hover:text-foreground"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                                lineNumber: 260,
                                columnNumber: 15
                            }, this),
                            link.label
                        ]
                    }, link.href, true, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                        lineNumber: 251,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 245,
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
                            lineNumber: 271,
                            columnNumber: 11
                        }, this),
                        "Logout"
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                    lineNumber: 268,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
                lineNumber: 267,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx",
        lineNumber: 226,
        columnNumber: 5
    }, this);
}
_s(Sidebar, "qVJ2KszoKNvxEnROUlBaNzVK2ec=", false, function() {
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
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DropdownMenu",
    ()=>DropdownMenu,
    "DropdownMenuCheckboxItem",
    ()=>DropdownMenuCheckboxItem,
    "DropdownMenuContent",
    ()=>DropdownMenuContent,
    "DropdownMenuGroup",
    ()=>DropdownMenuGroup,
    "DropdownMenuItem",
    ()=>DropdownMenuItem,
    "DropdownMenuLabel",
    ()=>DropdownMenuLabel,
    "DropdownMenuPortal",
    ()=>DropdownMenuPortal,
    "DropdownMenuRadioGroup",
    ()=>DropdownMenuRadioGroup,
    "DropdownMenuRadioItem",
    ()=>DropdownMenuRadioItem,
    "DropdownMenuSeparator",
    ()=>DropdownMenuSeparator,
    "DropdownMenuShortcut",
    ()=>DropdownMenuShortcut,
    "DropdownMenuSub",
    ()=>DropdownMenuSub,
    "DropdownMenuSubContent",
    ()=>DropdownMenuSubContent,
    "DropdownMenuSubTrigger",
    ()=>DropdownMenuSubTrigger,
    "DropdownMenuTrigger",
    ()=>DropdownMenuTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRightIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as CircleIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
function DropdownMenu({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dropdown-menu",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = DropdownMenu;
function DropdownMenuPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dropdown-menu-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c1 = DropdownMenuPortal;
function DropdownMenuTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dropdown-menu-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c2 = DropdownMenuTrigger;
function DropdownMenuContent({ className, sideOffset = 4, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "dropdown-menu-content",
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md', className),
            ...props
        }, void 0, false, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c3 = DropdownMenuContent;
function DropdownMenuGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "dropdown-menu-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c4 = DropdownMenuGroup;
function DropdownMenuItem({ className, inset, variant = 'default', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "dropdown-menu-item",
        "data-inset": inset,
        "data-variant": variant,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_c5 = DropdownMenuItem;
function DropdownMenuCheckboxItem({ className, children, checked, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        "data-slot": "dropdown-menu-checkbox-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_c6 = DropdownMenuCheckboxItem;
function DropdownMenuRadioGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioGroup"], {
        "data-slot": "dropdown-menu-radio-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_c7 = DropdownMenuRadioGroup;
function DropdownMenuRadioItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"], {
        "data-slot": "dropdown-menu-radio-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__["CircleIcon"], {
                        className: "size-2 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
_c8 = DropdownMenuRadioItem;
function DropdownMenuLabel({ className, inset, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "dropdown-menu-label",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('px-2 py-1.5 text-sm font-medium data-[inset]:pl-8', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 154,
        columnNumber: 5
    }, this);
}
_c9 = DropdownMenuLabel;
function DropdownMenuSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "dropdown-menu-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-border -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
_c10 = DropdownMenuSeparator;
function DropdownMenuShortcut({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "data-slot": "dropdown-menu-shortcut",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground ml-auto text-xs tracking-widest', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 184,
        columnNumber: 5
    }, this);
}
_c11 = DropdownMenuShortcut;
function DropdownMenuSub({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
        "data-slot": "dropdown-menu-sub",
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 198,
        columnNumber: 10
    }, this);
}
_c12 = DropdownMenuSub;
function DropdownMenuSubTrigger({ className, inset, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"], {
        "data-slot": "dropdown-menu-sub-trigger",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__["ChevronRightIcon"], {
                className: "ml-auto size-4"
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
_c13 = DropdownMenuSubTrigger;
function DropdownMenuSubContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"], {
        "data-slot": "dropdown-menu-sub-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
}
_c14 = DropdownMenuSubContent;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14;
__turbopack_context__.k.register(_c, "DropdownMenu");
__turbopack_context__.k.register(_c1, "DropdownMenuPortal");
__turbopack_context__.k.register(_c2, "DropdownMenuTrigger");
__turbopack_context__.k.register(_c3, "DropdownMenuContent");
__turbopack_context__.k.register(_c4, "DropdownMenuGroup");
__turbopack_context__.k.register(_c5, "DropdownMenuItem");
__turbopack_context__.k.register(_c6, "DropdownMenuCheckboxItem");
__turbopack_context__.k.register(_c7, "DropdownMenuRadioGroup");
__turbopack_context__.k.register(_c8, "DropdownMenuRadioItem");
__turbopack_context__.k.register(_c9, "DropdownMenuLabel");
__turbopack_context__.k.register(_c10, "DropdownMenuSeparator");
__turbopack_context__.k.register(_c11, "DropdownMenuShortcut");
__turbopack_context__.k.register(_c12, "DropdownMenuSub");
__turbopack_context__.k.register(_c13, "DropdownMenuSubTrigger");
__turbopack_context__.k.register(_c14, "DropdownMenuSubContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/avatar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "AvatarFallback",
    ()=>AvatarFallback,
    "AvatarImage",
    ()=>AvatarImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-avatar/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
function Avatar({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "avatar",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('relative flex size-8 shrink-0 overflow-hidden rounded-full', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/avatar.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = Avatar;
function AvatarImage({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Image"], {
        "data-slot": "avatar-image",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('aspect-square size-full', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/avatar.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c1 = AvatarImage;
function AvatarFallback({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fallback"], {
        "data-slot": "avatar-fallback",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-muted flex size-full items-center justify-center rounded-full', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/avatar.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c2 = AvatarFallback;
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Avatar");
__turbopack_context__.k.register(_c1, "AvatarImage");
__turbopack_context__.k.register(_c2, "AvatarFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden', {
    variants: {
        variant: {
            default: 'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
            secondary: 'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
            destructive: 'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Badge({ className, variant, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'span';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "badge",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/badge.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_c = Badge;
;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import {
//   Bell,
//   ChevronDown,
//   LogOut,
//   Settings,
//   User,
//   GraduationCap,
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import LogoImage from "@/asset/logo2.jpeg"; // adjust the path if needed
// import Image from "next/image";
// interface NavbarProps {
//   userRole?: string;
// }
// interface UserDetails {
//   firstName: string;
//   middleName?: string;
//   lastName: string;
//   email: string;
//   schoolId: number;
//   roleId: number;
// }
// interface School {
//   schoolId: number;
//   schoolName: string;
// }
// export function Navbar({ userRole = "Admin" }: NavbarProps) {
//   const router = useRouter();
//   const [userInitial, setUserInitial] = useState("U");
//   const [userName, setUserName] = useState(userRole); // fallback to role
//   const [userEmail, setUserEmail] = useState("");
//   const [schoolName, setSchoolName] = useState("ID Card Management System");
//   const [roleId, setRoleId] = useState<number>(0);
//   useEffect(() => {
//     const roleId = localStorage.getItem("roleId"); // string
//     const userId = localStorage.getItem("userId");
//     const schoolId = localStorage.getItem("schoolId");
//     if (!userId || !roleId) return;
//     const fetchUserData = async () => {
//       try {
//         // Fetch user details
//         const resUser = await fetch(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/Auth/userdetails/${userId}`
//         );
//         if (!resUser.ok) throw new Error("Failed to fetch user");
//         const userData = await resUser.json();
//         const fullName = `${userData.firstName} ${userData.lastName}`.trim();
//         setUserName(fullName);
//         setUserInitial(fullName.charAt(0));
//         setUserEmail(userData.email);
//         // Only fetch school name for Parent (2) or School (4)
//         if (roleId === "2" || roleId === "4") {
//           const resSchool = await fetch(
//             `${process.env.NEXT_PUBLIC_API_BASE_URL}/School/list`
//           );
//           if (!resSchool.ok) throw new Error("Failed to fetch schools");
//           const schools = await resSchool.json();
//           const school = schools.find(
//             (s: any) => s.schoolId.toString() === schoolId
//           );
//           if (school) setSchoolName(school.schoolName);
//         }
//       } catch (err) {
//         console.error("Navbar fetch error:", err);
//       }
//     };
//     fetchUserData();
//   }, []);
//   const handleLogout = () => {
//     localStorage.clear();
//     router.push("/login");
//   };
//   const roleColors: Record<string, string> = {
//     Admin: "bg-primary",
//     Parent: "bg-accent",
//     Partner: "bg-green-600",
//     School: "bg-blue-600",
//   };
//   const displayedRole =
//     roleId === 2 ? "Parent" : roleId === 4 ? "School" : userRole;
//   return (
//     <nav className="bg-card border-b border-border sticky top-0 z-50">
//       <div className="h-16 px-6 flex items-center justify-between">
//         {/* Logo / School */}
//         <div className="flex items-center gap-3">
//           <div className="w-20 h-20 flex items-center justify-center mb-3">
//             <Image
//               src={LogoImage}
//               alt="Logo"
//               width={60}
//               height={40}
//               className="object-contain rounded-xl border-2 border-gray-300"
//             />
//           </div>
//           <div>
//             <h1 className="text-lg font-bold text-foreground">
//               IDS ID SMART TECH
//             </h1>
//             <p className="text-xs text-muted-foreground">{schoolName}</p>
//           </div>
//         </div>
//         {/* Right Side */}
//         <div className="flex items-center gap-4">
//           {/* Notifications */}
//           <Button variant="ghost" size="icon" className="relative">
//             <Bell className="w-5 h-5 text-muted-foreground" />
//             <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] rounded-full flex items-center justify-center">
//               3
//             </span>
//           </Button>
//           {/* User Menu */}
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="ghost"
//                 className="flex items-center gap-2 h-10 px-3">
//                 <Avatar className="w-8 h-8">
//                   <AvatarFallback
//                     className={`${
//                       roleColors[displayedRole] || "bg-primary"
//                     } text-white text-sm`}>
//                     {userInitial}
//                   </AvatarFallback>
//                 </Avatar>
//                 <div className="hidden md:block text-left">
//                   <p className="text-sm font-medium">{userName}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {displayedRole}
//                   </p>
//                 </div>
//                 <ChevronDown className="w-4 h-4 text-muted-foreground" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-56">
//               <div className="px-3 py-2 border-b border-border">
//                 <p className="font-medium">{userName}</p>
//                 <p className="text-xs text-muted-foreground">{userEmail}</p>
//                 <Badge
//                   className={`mt-2 ${roleColors[displayedRole]} text-white`}>
//                   {displayedRole}
//                 </Badge>
//               </div>
//               <DropdownMenuItem className="cursor-pointer">
//                 <User className="w-4 h-4 mr-2" /> Profile
//               </DropdownMenuItem>
//               <DropdownMenuItem className="cursor-pointer">
//                 <Settings className="w-4 h-4 mr-2" /> Settings
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem
//                 onClick={handleLogout}
//                 className="cursor-pointer text-destructive focus:text-destructive">
//                 <LogOut className="w-4 h-4 mr-2" /> Logout
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>
//     </nav>
//   );
// }
__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/dropdown-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/bell.js [app-client] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/settings.js [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg.mjs { IMAGE => "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/asset/logo2.jpeg (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)'); // Default logo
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
;
function Navbar({ userRole = "Admin" }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [userInitial, setUserInitial] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("U");
    const [userName, setUserName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(userRole);
    const [userEmail, setUserEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [schoolName, setSchoolName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("ID Card Management System");
    const [schoolLogo, setSchoolLogo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [roleId, setRoleId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const roleIdStr = localStorage.getItem("roleId");
            const userId = localStorage.getItem("userId");
            const schoolId = localStorage.getItem("schoolId");
            if (!userId || !roleIdStr) return;
            const roleIdNum = parseInt(roleIdStr, 10);
            setRoleId(roleIdNum);
            const fetchUserData = {
                "Navbar.useEffect.fetchUserData": async ()=>{
                    try {
                        // Fetch user details
                        const resUser = await fetch(`${("TURBOPACK compile-time value", "https://localhost:7135/api")}/Auth/userdetails/${userId}`);
                        if (!resUser.ok) throw new Error("Failed to fetch user");
                        const userData = await resUser.json();
                        const fullName = `${userData.firstName} ${userData.lastName}`.trim();
                        setUserName(fullName);
                        setUserInitial(fullName.charAt(0));
                        setUserEmail(userData.email);
                        // Only fetch school info for Parent or School users
                        if (roleIdNum === 2 || roleIdNum === 4) {
                            const resSchool = await fetch(`${("TURBOPACK compile-time value", "https://localhost:7135/api")}/School/list`);
                            if (!resSchool.ok) throw new Error("Failed to fetch schools");
                            const schools = await resSchool.json();
                            const school = schools.find({
                                "Navbar.useEffect.fetchUserData.school": (s)=>s.schoolId.toString() === schoolId
                            }["Navbar.useEffect.fetchUserData.school"]);
                            if (school) {
                                setSchoolName(school.schoolName);
                                if (school.schoolLogo) {
                                    setSchoolLogo(`data:image/jpeg;base64,${school.schoolLogo}`);
                                }
                            }
                        }
                    } catch (err) {
                        console.error("Navbar fetch error:", err);
                    }
                }
            }["Navbar.useEffect.fetchUserData"];
            fetchUserData();
        }
    }["Navbar.useEffect"], []);
    const handleLogout = ()=>{
        localStorage.clear();
        router.push("/login");
    };
    const roleColors = {
        Admin: "bg-primary",
        Parent: "bg-accent",
        Partner: "bg-green-600",
        School: "bg-blue-600"
    };
    const displayedRole = roleId === 2 ? "Parent" : roleId === 4 ? "School" : userRole;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "bg-card border-b border-border sticky top-0 z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-16 px-6 flex items-center justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-20 h-20 flex items-center justify-center mb-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: schoolLogo || __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$asset$2f$logo2$2e$jpeg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                                alt: schoolName,
                                width: 60,
                                height: 58,
                                className: "object-contain rounded-xl border-2 border-gray-300"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                lineNumber: 300,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                            lineNumber: 299,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-lg font-bold text-foreground",
                                children: schoolName
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                lineNumber: 309,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                            lineNumber: 308,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                    lineNumber: 298,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "ghost",
                            size: "icon",
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                    className: "w-5 h-5 text-muted-foreground"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                    lineNumber: 318,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] rounded-full flex items-center justify-center",
                                    children: "3"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                    lineNumber: 319,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                            lineNumber: 317,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        className: "flex items-center gap-2 h-10 px-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                className: "w-8 h-8",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                    className: `${roleColors[displayedRole] || "bg-primary"} text-white text-sm`,
                                                    children: userInitial
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 331,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                lineNumber: 330,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "hidden md:block text-left",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-medium",
                                                        children: userName
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                        lineNumber: 339,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-muted-foreground",
                                                        children: displayedRole
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                        lineNumber: 340,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                lineNumber: 338,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "w-4 h-4 text-muted-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                lineNumber: 344,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                        lineNumber: 327,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                    lineNumber: 326,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                    align: "end",
                                    className: "w-56",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "px-3 py-2 border-b border-border",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium",
                                                    children: userName
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 350,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: userEmail
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 351,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                    className: `mt-2 ${roleColors[displayedRole]} text-white`,
                                                    children: displayedRole
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 352,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                            lineNumber: 349,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            className: "cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                    className: "w-4 h-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 359,
                                                    columnNumber: 17
                                                }, this),
                                                " Profile"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                            lineNumber: 358,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            className: "cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                    className: "w-4 h-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 363,
                                                    columnNumber: 17
                                                }, this),
                                                " Settings"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                            lineNumber: 362,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                            lineNumber: 366,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: handleLogout,
                                            className: "cursor-pointer text-destructive focus:text-destructive",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                    className: "w-4 h-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                                    lineNumber: 371,
                                                    columnNumber: 17
                                                }, this),
                                                " Logout"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                            lineNumber: 368,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                                    lineNumber: 348,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                            lineNumber: 325,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
                    lineNumber: 315,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
            lineNumber: 296,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx",
        lineNumber: 295,
        columnNumber: 5
    }, this);
}
_s(Navbar, "iNoxmrC1BIQ3pzMcFSxGwY4LIe4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=3d860_Prashant%20Coding_Project%20ID%20CARD_Project%20ID%20CARD_School%20Id%20card%20UI_d426eab2._.js.map