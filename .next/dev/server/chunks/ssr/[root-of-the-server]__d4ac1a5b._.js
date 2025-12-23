module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/school/loading.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/school/loading.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/school/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// "use client"
// import { useState } from "react"
// import { PageHeader } from "@/components/common/page-header"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Badge } from "@/components/ui/badge"
// import { Edit2, Building2, Save, Upload } from "lucide-react"
// import { mockSchoolSection } from "@/lib/mock-data"
// export default function SchoolManagement() {
//   const [schoolData, setSchoolData] = useState(mockSchoolSection)
//   const [isEditing, setIsEditing] = useState(false)
//   const handleSave = () => {
//     setIsEditing(false)
//     // API call to save school data
//   }
//   return (
//     <div className="space-y-6">
//       <PageHeader title="School Settings" description="Manage school information and branding" />
//       <Tabs defaultValue="info" className="space-y-6">
//         <TabsList className="grid w-full max-w-md grid-cols-2">
//           <TabsTrigger value="info">School Information</TabsTrigger>
//           <TabsTrigger value="branding">Branding</TabsTrigger>
//         </TabsList>
//         {/* School Information Tab */}
//         <TabsContent value="info">
//           <Card className="shadow-lg border-0">
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle className="flex items-center gap-2">
//                   <Building2 className="w-5 h-5 text-primary" />
//                   School Information
//                 </CardTitle>
//                 <CardDescription>Basic school details displayed on ID cards</CardDescription>
//               </div>
//               {!isEditing ? (
//                 <Button onClick={() => setIsEditing(true)} variant="outline">
//                   <Edit2 className="w-4 h-4 mr-2" />
//                   Edit
//                 </Button>
//               ) : (
//                 <div className="flex gap-2">
//                   <Button onClick={() => setIsEditing(false)} variant="outline">
//                     Cancel
//                   </Button>
//                   <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
//                     <Save className="w-4 h-4 mr-2" />
//                     Save
//                   </Button>
//                 </div>
//               )}
//             </CardHeader>
//             <CardContent className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                   <Label>School Name (Tenant Name)</Label>
//                   <Input
//                     value={schoolData.tenantName}
//                     onChange={(e) => setSchoolData({ ...schoolData, tenantName: e.target.value })}
//                     disabled={!isEditing}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Phone Number</Label>
//                   <Input
//                     value={schoolData.tenantPhone}
//                     onChange={(e) => setSchoolData({ ...schoolData, tenantPhone: e.target.value })}
//                     disabled={!isEditing}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Email Address</Label>
//                   <Input
//                     type="email"
//                     value={schoolData.tenantEmail}
//                     onChange={(e) => setSchoolData({ ...schoolData, tenantEmail: e.target.value })}
//                     disabled={!isEditing}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Record Status</Label>
//                   <div className="flex items-center gap-2">
//                     <Badge className={schoolData.recordStatus === "A" ? "bg-green-500" : "bg-red-500"}>
//                       {schoolData.recordStatus === "A" ? "Active" : "Inactive"}
//                     </Badge>
//                     <span className="text-xs text-muted-foreground">
//                       Created: {new Date(schoolData.createdOn).toLocaleDateString()}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label>School Address (Tenant Address)</Label>
//                 <Textarea
//                   value={schoolData.tenantAddress}
//                   onChange={(e) => setSchoolData({ ...schoolData, tenantAddress: e.target.value })}
//                   disabled={!isEditing}
//                   rows={3}
//                 />
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>
//         {/* Branding Tab */}
//         <TabsContent value="branding">
//           <Card className="shadow-lg border-0">
//             <CardHeader>
//               <CardTitle>School Branding</CardTitle>
//               <CardDescription>Logo and visual identity for ID cards</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               <div className="flex flex-col md:flex-row gap-8">
//                 <div className="space-y-4">
//                   <Label>School Logo</Label>
//                   <div className="w-40 h-40 rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-muted/30 overflow-hidden">
//                     {schoolData.logoUrl ? (
//                       <img
//                         src={schoolData.logoUrl || "/placeholder.svg"}
//                         alt="School Logo"
//                         className="w-full h-full object-contain p-4"
//                       />
//                     ) : (
//                       <div className="text-center">
//                         <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
//                         <p className="text-xs text-muted-foreground">Upload Logo</p>
//                       </div>
//                     )}
//                   </div>
//                   <Input type="file" accept="image/*" className="w-40" />
//                   <p className="text-xs text-muted-foreground">Recommended: 200x200px PNG</p>
//                 </div>
//                 <div className="flex-1 space-y-4">
//                   <div>
//                     <Label className="mb-2 block">ID Card Preview</Label>
//                     <div className="bg-gradient-to-br from-primary to-primary/90 rounded-xl p-6 text-white max-w-xs">
//                       <div className="text-center border-b border-white/20 pb-4 mb-4">
//                         <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
//                           <Building2 className="w-6 h-6 text-primary" />
//                         </div>
//                         <h3 className="font-bold text-sm">{schoolData.tenantName}</h3>
//                         <p className="text-xs opacity-80">Student Identity Card</p>
//                       </div>
//                       <div className="text-center text-xs opacity-70">
//                         <p>{schoolData.tenantAddress}</p>
//                         <p className="mt-1">{schoolData.tenantPhone}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   )
// }
}),
"[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/school/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/Prashant Coding/Project ID CARD/Project ID CARD/School Id card UI/app/admin/school/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d4ac1a5b._.js.map