import { useState, useEffect } from "react"; // 🚨 إضافة useEffect
import { Course, Category } from "@/types"; // 🚨 تأكد من وجود Category type لو بتستخدمها
import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseForm } from "@/components/courses/CourseForm";
import { CourseDetailsDialog } from "@/components/courses/CourseDetailsDialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Plus, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import useAllCourses from "@/hooks/useAllCourses";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAddNewCourse } from "@/hooks/useAddNewCourse";

export default function CoursesManagement() {
  // 🚨 هنا بنستخدم فقط الـ functions من useData
  // الـ `courses` اللي جاية من useData() مش هنستخدمها مباشرة للعرض بما أن useAllCourses هو المصدر
  const { categories, addCourse, updateCourse, deleteCourse } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("title");
  const [formOpen, setFormOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [courseToDelete, setCourseToDelete] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState(false); // 🚨 غيرت الاسم لـ loadingAction عشان ميحصلش خلط مع loading الـ data
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // 🚨 استخدام الـ hook لجلب الداتا وحالة الـ loading والـ error
  const { data: allCourses, isLoading, error } = useAllCourses();
  console.log(allCourses);
  const coursesToDisplay = allCourses?.data || [];
  const {mutate}= useAddNewCourse()
  const filteredCourses = coursesToDisplay
    .filter((course: Course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        filterCategory === "all" || course.category === filterCategory;
      const matchesStatus =
        filterStatus === "all" || course.status === filterStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a: Course, b: Course) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "price") return a.price - b.price;
      return 0;
    });

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 🚨 reset currentPage لما الفلاتر تتغير
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCategory, filterStatus, sortBy]);

  const handleAddCourse = () => {
    setSelectedCourse(null);
    setFormOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setSelectedCourse(course);
    setFormOpen(true);
  };

  const handleViewCourse = (course: Course) => {
    setSelectedCourse(course);
    setDetailsOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setCourseToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!courseToDelete) return;
    setLoadingAction(true); // 🚨 استخدام loadingAction
    try {
      await deleteCourse(courseToDelete);
      toast({
        title: "Success",
        description: "Course deleted successfully",
      });
      setDeleteDialogOpen(false);
      setCourseToDelete(null);
      // 🚨 بعد الحذف الناجح، لو الـ `useAllCourses` بيستخدم مكتبة زي react-query أو swr،
      // ممكن تحتاج تعمل invalidate cache أو refetch للداتا عشان تتحدث تلقائيًا.
      // لو الـ `deleteCourse` من DataContext بتعمل update للـ local state بتاعتها،
      // يبقى مفيش داعي للقلق، بس لو بتعتمد على الـ API بس، الـ hook محتاج يعرف ان الداتا اتغيرت.
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete course",
        variant: "destructive",
      });
    } finally {
      setLoadingAction(false); // 🚨 استخدام loadingAction
    }
  };

  const handleFormSubmit = async (data: Omit<Course, "id" | "createdAt">) => {
    setLoadingAction(true); // 🚨 استخدام loadingAction
    try {
      if (selectedCourse) {
        await updateCourse(selectedCourse.id, data);
        toast({
          title: "Success",
          description: "Course updated successfully",
        });
      } else {
        await mutate(data);
        toast({
          title: "Success",
          description: "Course created successfully",
        });
      }
      setFormOpen(false);
      setSelectedCourse(null);
      // 🚨 هنا برضه نفس الملاحظة عن تحديث الداتا بعد الإضافة/التعديل
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save course",
        variant: "destructive",
      });
    } finally {
      setLoadingAction(false); // 🚨 استخدام loadingAction
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Courses Management</h1>
          <p className="text-muted-foreground">Manage your course catalog</p>
        </div>
        <Button onClick={handleAddCourse} disabled={loadingAction || isLoading}>
          {" "}
          {/* 🚨 تعطيل الزرار لو في عملية بتحصل */}
          <Plus className="h-4 w-4 mr-2" />
          Add Course
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {/* 🚨 تأكد ان categories جاية صح من useData او اي مصدر تاني */}
            {categories.map(
              (
                cat: Category // 🚨 تحديد نوع cat
              ) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="title">Sort by Title</SelectItem>
            <SelectItem value="price">Sort by Price</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 🚨 إدارة حالات الـ Loading و Error */}
      {isLoading && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading courses...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12 text-destructive">
          <p>Error: {error.message || "Failed to load courses."}</p>
        </div>
      )}

      {/* 🚨 عرض الكورسات فقط لو مش isLoading ومفيش error وعندك كورسات */}
      {!isLoading && !error && paginatedCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEdit={handleEditCourse}
              onDelete={handleDeleteClick}
              onView={handleViewCourse}
            />
          ))}
        </div>
      )}

       {isLoading   && <LoadingSpinner message="Loading courses..." size={28} />}


      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1 || loadingAction || isLoading}
          >
            Previous
          </Button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                onClick={() => setCurrentPage(page)}
                disabled={loadingAction || isLoading}
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || loadingAction || isLoading}
          >
            Next
          </Button>
        </div>
      )}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedCourse ? "Edit Course" : "Add New Course"}
            </DialogTitle>
          </DialogHeader>
          <CourseForm
            course={selectedCourse || undefined}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setFormOpen(false);
              setSelectedCourse(null);
            }}
            isLoading={loadingAction} // 🚨 تمرير حالة الـ loading للـ form عشان يقفل الأزرار
          />
        </DialogContent>
      </Dialog>

      <CourseDetailsDialog
        course={selectedCourse}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Course"
        description="Are you sure you want to delete this course? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        confirmText="Delete"
        isLoading={loadingAction} // 🚨 تمرير حالة الـ loading للـ confirm dialog
      />
    </div>
  );
}
