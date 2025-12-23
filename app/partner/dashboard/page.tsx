// "use client"

// import { useState } from "react"
// import { PageHeader } from "@/components/common/page-header"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import {
//   Search,
//   Eye,
//   Users,
//   BookOpen,
//   GraduationCap,
//   Filter,
//   User,
//   Phone,
//   MapPin,
//   Droplet,
//   Calendar,
// } from "lucide-react"
// import { mockStudents, mockClasses } from "@/lib/mock-data"
// import type { Student } from "@/lib/types"

// export default function PartnerDashboard() {
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filterClass, setFilterClass] = useState<string>("all")
//   const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)

//   const filteredStudents = mockStudents.filter((s) => {
//     const matchesSearch = s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || s.rollNo.includes(searchTerm)
//     const matchesClass = filterClass === "all" || s.classId.toString() === filterClass
//     return matchesSearch && matchesClass
//   })

//   const stats = [
//     { icon: Users, label: "Total Students", value: mockStudents.length, color: "bg-primary" },
//     { icon: BookOpen, label: "Total Classes", value: mockClasses.length, color: "bg-accent" },
//     {
//       icon: GraduationCap,
//       label: "Approved IDs",
//       value: mockStudents.filter((s) => s.status === "Approved").length,
//       color: "bg-green-600",
//     },
//   ]

//   return (
//     <div className="space-y-6">
//       <PageHeader title="Partner Dashboard" description="View and access student information" />

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {stats.map((stat, idx) => (
//           <Card key={idx} className="shadow-lg border-0">
//             <CardContent className="p-4 flex items-center gap-4">
//               <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
//                 <stat.icon className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <p className="text-2xl font-bold">{stat.value}</p>
//                 <p className="text-sm text-muted-foreground">{stat.label}</p>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {/* Search and Filter */}
//       <Card className="shadow-lg border-0">
//         <CardContent className="p-4">
//           <div className="flex flex-col md:flex-row gap-4">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input
//                 placeholder="Search by name or roll number..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//             <Select value={filterClass} onValueChange={setFilterClass}>
//               <SelectTrigger className="w-full md:w-48">
//                 <Filter className="w-4 h-4 mr-2" />
//                 <SelectValue placeholder="Filter by class" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Classes</SelectItem>
//                 {mockClasses.map((cls) => (
//                   <SelectItem key={cls.classId} value={cls.classId.toString()}>
//                     {cls.className}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Students Grid */}
//       <Card className="shadow-lg border-0">
//         <CardHeader>
//           <CardTitle>Student Directory</CardTitle>
//           <CardDescription>Showing {filteredStudents.length} students</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {filteredStudents.map((student) => (
//               <div
//                 key={student.id}
//                 className="p-4 bg-muted/30 rounded-xl hover:bg-muted/50 hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-primary/20"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
//                     <User className="w-7 h-7 text-primary" />
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="font-semibold truncate">{student.fullName}</p>
//                     <p className="text-sm text-muted-foreground">
//                       {student.className} - {student.divisionName}
//                     </p>
//                     <p className="text-xs text-muted-foreground mt-1">Roll: {student.rollNo}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
//                   <Badge
//                     variant="outline"
//                     className={
//                       student.status === "Approved"
//                         ? "border-green-500 text-green-600"
//                         : "border-amber-500 text-amber-600"
//                     }
//                   >
//                     {student.status}
//                   </Badge>
//                   <Dialog>
//                     <DialogTrigger asChild>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         className="text-primary"
//                         onClick={() => setSelectedStudent(student)}
//                       >
//                         <Eye className="w-4 h-4 mr-1" />
//                         View
//                       </Button>
//                     </DialogTrigger>
//                     <DialogContent className="max-w-md">
//                       <DialogHeader>
//                         <DialogTitle>Student Details</DialogTitle>
//                       </DialogHeader>
//                       {selectedStudent && (
//                         <div className="space-y-4">
//                           <div className="flex items-center gap-4">
//                             <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
//                               <User className="w-10 h-10 text-primary" />
//                             </div>
//                             <div>
//                               <h3 className="text-lg font-bold">{selectedStudent.fullName}</h3>
//                               <p className="text-muted-foreground">
//                                 {selectedStudent.className} - Division {selectedStudent.divisionName}
//                               </p>
//                               <Badge className="mt-2 bg-green-500">{selectedStudent.status}</Badge>
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
//                             <div className="flex items-center gap-2 text-sm">
//                               <Calendar className="w-4 h-4 text-muted-foreground" />
//                               <span>{new Date(selectedStudent.dob).toLocaleDateString()}</span>
//                             </div>
//                             <div className="flex items-center gap-2 text-sm">
//                               <Droplet className="w-4 h-4 text-muted-foreground" />
//                               <span>{selectedStudent.bloodGroup}</span>
//                             </div>
//                             <div className="flex items-center gap-2 text-sm col-span-2">
//                               <Phone className="w-4 h-4 text-muted-foreground" />
//                               <span>{selectedStudent.parentPhone}</span>
//                             </div>
//                             <div className="flex items-start gap-2 text-sm col-span-2">
//                               <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
//                               <span>{selectedStudent.address}</span>
//                             </div>
//                           </div>

//                           <div className="pt-4 border-t border-border">
//                             <p className="text-sm text-muted-foreground">Parent/Guardian</p>
//                             <p className="font-medium">{selectedStudent.parentName}</p>
//                           </div>
//                         </div>
//                       )}
//                     </DialogContent>
//                   </Dialog>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {filteredStudents.length === 0 && (
//             <div className="text-center py-12 text-muted-foreground">
//               <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
//               <p>No students found matching your criteria.</p>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }



"use client"

import { useState } from "react"
import { PageHeader } from "@/components/common/page-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  Search,
  Eye,
  Users,
  BookOpen,
  GraduationCap,
  Filter,
  User,
  Phone,
  MapPin,
  Droplet,
  Calendar,
} from "lucide-react"
import { mockStudents, mockClasses } from "@/lib/mock-data"
import type { Student } from "@/lib/types"

export default function PartnerDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterClass, setFilterClass] = useState<string>("all")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)

  const filteredStudents = mockStudents.filter((s) => {
    const matchesSearch = s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || s.rollNo.includes(searchTerm)
    const matchesClass = filterClass === "all" || s.classId.toString() === filterClass
    return matchesSearch && matchesClass
  })

  const stats = [
    { icon: Users, label: "Total Students", value: mockStudents.length, color: "bg-primary" },
    { icon: BookOpen, label: "Total Classes", value: mockClasses.length, color: "bg-accent" },
    {
      icon: GraduationCap,
      label: "Approved IDs",
      value: mockStudents.filter((s) => s.status === "Approved").length,
      color: "bg-green-600",
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Partner Dashboard" description="View and access student information" />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="shadow-lg border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card className="shadow-lg border-0">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              {mockClasses.map((cls) => (
                <SelectItem key={cls.classId} value={cls.classId.toString()}>
                  {cls.className}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Students Grid */}
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>Showing {filteredStudents.length} students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((student) => (
              <Dialog key={student.id}>
                <DialogTrigger asChild>
                  <div
                    onClick={() => setSelectedStudent(student)}
                    className="p-4 bg-muted/30 rounded-xl hover:bg-muted/50 hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-primary/20"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {student.photoPath ? (
                          <img
                            src={`data:image/jpeg;base64,${student.photoPath}`}
                            alt={student.fullName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-7 h-7 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{student.fullName}</p>
                        <p className="text-sm text-muted-foreground">
                          {student.className} - {student.divisionName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Roll: {student.rollNo}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
                      <Badge
                        variant="outline"
                        className={
                          student.status === "Approved"
                            ? "border-green-500 text-green-600"
                            : "border-amber-500 text-amber-600"
                        }
                      >
                        {student.status}
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-primary">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Student Details</DialogTitle>
                  </DialogHeader>

                  {selectedStudent && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                          {selectedStudent.photoPath ? (
                            <img
                              src={`data:image/jpeg;base64,${selectedStudent.photoPath}`}
                              alt={selectedStudent.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-10 h-10 text-primary" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{selectedStudent.fullName}</h3>
                          <p className="text-muted-foreground">
                            {selectedStudent.className} - Division {selectedStudent.divisionName}
                          </p>
                          <Badge className="mt-2 bg-green-500">{selectedStudent.status}</Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{new Date(selectedStudent.dob).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Droplet className="w-4 h-4 text-muted-foreground" />
                          <span>{selectedStudent.bloodGroup}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm col-span-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span>{selectedStudent.parentPhone}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm col-span-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <span>{selectedStudent.address}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border">
                        <p className="text-sm text-muted-foreground">Parent/Guardian</p>
                        <p className="font-medium">{selectedStudent.parentName}</p>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No students found matching your criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

