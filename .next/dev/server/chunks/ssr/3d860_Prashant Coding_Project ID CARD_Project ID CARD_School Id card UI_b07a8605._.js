module.exports = [
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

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
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Sidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Sidebar() from the server but Sidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx <module evaluation>", "Sidebar");
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Sidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Sidebar() from the server but Sidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx", "Sidebar");
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ParentLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/navbar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/components/common/sidebar.tsx [app-rsc] (ecmascript)");
;
;
;
function ParentLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-screen bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Sidebar"], {
                role: "parent"
            }, void 0, false, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$components$2f$common$2f$navbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Navbar"], {
                        userRole: "Parent"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Prashant__Coding$2f$Project__ID__CARD$2f$Project__ID__CARD$2f$School__Id__card__UI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex-1 overflow-y-auto p-6",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/parent/layout.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=3d860_Prashant%20Coding_Project%20ID%20CARD_Project%20ID%20CARD_School%20Id%20card%20UI_b07a8605._.js.map