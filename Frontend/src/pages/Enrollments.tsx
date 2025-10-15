import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Trash2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function Enrollments() {
  const { enrollments, deleteEnrollment } = useData();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [enrollmentToDelete, setEnrollmentToDelete] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDeleteClick = (id: string) => {
    setEnrollmentToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!enrollmentToDelete) return;
    setLoading(true);
    try {
      await deleteEnrollment(enrollmentToDelete);
      toast({
        title: 'Success',
        description: 'Enrollment deleted successfully',
      });
      setDeleteDialogOpen(false);
      setEnrollmentToDelete(null);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete enrollment',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Enrollments</h1>
        <p className="text-muted-foreground">View and manage student enrollments</p>
      </div>

      <div className="bg-card rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead>Course Title</TableHead>
              <TableHead>Enrollment Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enrollments.map((enrollment) => (
              <TableRow key={enrollment.id}>
                <TableCell className="font-medium">{enrollment.studentName}</TableCell>
                <TableCell>{enrollment.courseTitle}</TableCell>
                <TableCell>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant={enrollment.status === 'Completed' ? 'default' : 'secondary'}>
                    {enrollment.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteClick(enrollment.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {enrollments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No enrollments found</p>
        </div>
      )}

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Enrollment"
        description="Are you sure you want to delete this enrollment? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        confirmText="Delete"
      />
    </div>
  );
}
